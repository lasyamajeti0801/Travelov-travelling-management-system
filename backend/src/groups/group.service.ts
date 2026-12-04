import { GroupPoll, PollOption, ChatMessage, NotificationType } from '@travelov/types';
import { CreatePollSchema, VotePollSchema, SendChatMessageSchema } from '@travelov/validation';
import { db } from '@travelov/database';
import { generateUuid } from '@travelov/utilities';
import { NotFoundException, BadRequestException, ForbiddenException } from '../common/http.exceptions';
import { NotificationService } from '../notifications/notification.service';

export class GroupService {
  /**
   * Verifies member or organizer access to trip
   */
  private static async verifyTripAccess(tripId: string, userId: string): Promise<void> {
    const res = await db.query(
      `SELECT 1 FROM trips WHERE id = $1 AND (organizer_id = $2 OR id IN (
        SELECT trip_id FROM trip_members WHERE trip_id = $1 AND user_id = $2
      ))`,
      [tripId, userId]
    );

    if (res.rows.length === 0) {
      throw new ForbiddenException('You do not have access to this trip');
    }
  }

  /**
   * Creates a group poll for trip decision making
   */
  static async createPoll(tripId: string, userId: string, body: unknown): Promise<GroupPoll> {
    await this.verifyTripAccess(tripId, userId);
    const validated = CreatePollSchema.parse(body);

    const pollId = generateUuid();
    const expiresAt = validated.expiresInHours
      ? new Date(Date.now() + validated.expiresInHours * 3600 * 1000)
      : new Date(Date.now() + 72 * 3600 * 1000); // 3 days default

    await db.transaction(async client => {
      await client.query(
        `INSERT INTO group_polls (
          id, trip_id, creator_user_id, title, description, is_multi_choice,
          is_anonymous, expires_at, is_closed, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, false, NOW(), NOW())`,
        [
          pollId,
          tripId,
          userId,
          validated.title,
          validated.description || null,
          validated.isMultiChoice || false,
          validated.isAnonymous || false,
          expiresAt
        ]
      );

      for (const opt of validated.options) {
        await client.query(
          `INSERT INTO poll_options (id, poll_id, text, reference_id, reference_type, vote_count)
           VALUES ($1, $2, $3, $4, $5, 0)`,
          [
            generateUuid(),
            pollId,
            opt.text,
            opt.referenceId || null,
            opt.referenceType || 'CUSTOM'
          ]
        );
      }
    });

    // Notify trip members
    const membersRes = await db.query<{ user_id: string }>(
      'SELECT user_id FROM trip_members WHERE trip_id = $1 AND user_id != $2',
      [tripId, userId]
    );
    for (const m of membersRes.rows) {
      await NotificationService.sendNotification(
        m.user_id,
        NotificationType.GROUP_POLL_CREATED,
        'New Trip Poll Created',
        `Vote on: "${validated.title}"`,
        undefined,
        `/trips/${tripId}/polls`
      );
    }

    return this.getPollById(pollId, tripId, userId);
  }

  /**
   * Retrieves single poll with options and live vote tallies
   */
  static async getPollById(pollId: string, tripId: string, userId: string): Promise<GroupPoll> {
    await this.verifyTripAccess(tripId, userId);

    const pollRes = await db.query<GroupPoll>(
      'SELECT * FROM group_polls WHERE id = $1 AND trip_id = $2 LIMIT 1',
      [pollId, tripId]
    );

    const poll = pollRes.rows[0];
    if (!poll) {
      throw new NotFoundException(`Poll '${pollId}' not found`);
    }

    const optionsRes = await db.query<PollOption>(
      'SELECT * FROM poll_options WHERE poll_id = $1 ORDER BY vote_count DESC, id ASC',
      [pollId]
    );
    poll.options = optionsRes.rows;

    return poll;
  }

  /**
   * Lists all polls for a trip
   */
  static async getTripPolls(tripId: string, userId: string): Promise<GroupPoll[]> {
    await this.verifyTripAccess(tripId, userId);

    const pollsRes = await db.query<GroupPoll>(
      'SELECT * FROM group_polls WHERE trip_id = $1 ORDER BY created_at DESC',
      [tripId]
    );

    const polls = pollsRes.rows;
    for (const poll of polls) {
      const optionsRes = await db.query<PollOption>(
        'SELECT * FROM poll_options WHERE poll_id = $1 ORDER BY vote_count DESC, id ASC',
        [poll.id]
      );
      poll.options = optionsRes.rows;
    }

    return polls;
  }

  /**
   * Submits a vote on a poll option
   */
  static async vote(tripId: string, pollId: string, userId: string, body: unknown): Promise<GroupPoll> {
    await this.verifyTripAccess(tripId, userId);
    const validated = VotePollSchema.parse(body);

    const poll = await this.getPollById(pollId, tripId, userId);
    if (poll.isClosed) {
      throw new BadRequestException('This poll is closed for voting');
    }

    // Check if user already voted
    const existingVote = await db.query(
      'SELECT id FROM poll_votes WHERE poll_id = $1 AND user_id = $2',
      [pollId, userId]
    );

    if (!poll.isMultiChoice && existingVote.rows.length > 0) {
      throw new BadRequestException('You have already voted on this single-choice poll');
    }

    await db.transaction(async client => {
      await client.query(
        'INSERT INTO poll_votes (id, poll_id, option_id, user_id, voted_at) VALUES ($1, $2, $3, $4, NOW())',
        [generateUuid(), pollId, validated.optionId, userId]
      );

      await client.query(
        'UPDATE poll_options SET vote_count = vote_count + 1 WHERE id = $1',
        [validated.optionId]
      );
    });

    return this.getPollById(pollId, tripId, userId);
  }

  /**
   * Closes a poll and calculates winner
   */
  static async closePoll(tripId: string, pollId: string, userId: string): Promise<GroupPoll> {
    await this.verifyTripAccess(tripId, userId);

    const poll = await this.getPollById(pollId, tripId, userId);
    if (poll.isClosed) {
      return poll;
    }

    const topOption = poll.options[0];
    const winningId = topOption && topOption.voteCount > 0 ? topOption.id : null;

    await db.query(
      'UPDATE group_polls SET is_closed = true, winning_option_id = $1, updated_at = NOW() WHERE id = $2',
      [winningId, pollId]
    );

    return this.getPollById(pollId, tripId, userId);
  }

  /**
   * Posts a chat message in the trip stream
   */
  static async sendChatMessage(tripId: string, userId: string, body: unknown): Promise<ChatMessage> {
    await this.verifyTripAccess(tripId, userId);
    const validated = SendChatMessageSchema.parse(body);

    // Fetch sender profile name
    const userRes = await db.query<{ first_name: string; last_name: string; avatar_url?: string }>(
      'SELECT first_name, last_name, avatar_url FROM users WHERE id = $1',
      [userId]
    );
    const u = userRes.rows[0];
    const senderDisplayName = u ? `${u.first_name} ${u.last_name}`.trim() : 'Traveler';

    const msgId = generateUuid();
    await db.query(
      `INSERT INTO chat_messages (
        id, trip_id, sender_user_id, sender_display_name, sender_avatar_url, content, message_type, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())`,
      [
        msgId,
        tripId,
        userId,
        senderDisplayName,
        u?.avatar_url || null,
        validated.content,
        validated.messageType || 'TEXT'
      ]
    );

    const res = await db.query<ChatMessage>('SELECT * FROM chat_messages WHERE id = $1', [msgId]);
    return res.rows[0]!;
  }

  /**
   * Retrieves trip group chat history
   */
  static async getChatMessages(tripId: string, userId: string, limit = 50): Promise<ChatMessage[]> {
    await this.verifyTripAccess(tripId, userId);

    const res = await db.query<ChatMessage>(
      'SELECT * FROM chat_messages WHERE trip_id = $1 ORDER BY created_at DESC LIMIT $2',
      [tripId, limit]
    );

    // Return in chronological order for conversation stream
    return res.rows.reverse();
  }
}
