import { Trip, TripStatus, TripMember, MemberTripRole, InvitationStatus } from '@travelov/types';
import { CreateTripSchema, UpdateTripSchema, InviteMemberSchema } from '@travelov/validation';
import { db } from '@travelov/database';
import { generateUuid, calculateDurationDays } from '@travelov/utilities';
import { NotFoundException, ForbiddenException, BadRequestException } from '../common/http.exceptions';
import { AuditLoggerService } from '../security/audit-logger.service';

export class TripService {
  static async createTrip(userId: string, body: unknown): Promise<Trip> {
    const validated = CreateTripSchema.parse(body);
    const durationDays = calculateDurationDays(validated.startDate, validated.endDate);

    const tripId = generateUuid();
    const shareToken = generateUuid().replace(/-/g, '').slice(0, 12);

    await db.transaction(async client => {
      await client.query(
        `INSERT INTO trips (
          id, title, description, organizer_id, origin_city, destination_city,
          start_date, end_date, duration_days, traveler_count, total_budget,
          estimated_total_cost, actual_spent, currency, trip_type, status,
          share_token, tags, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 0, 0, 'INR', $12, $13, $14, $15, NOW(), NOW())`,
        [
          tripId,
          validated.title,
          validated.description || null,
          userId,
          validated.originCity,
          validated.destinationCity,
          validated.startDate,
          validated.endDate,
          durationDays,
          validated.travelerCount,
          validated.totalBudget,
          validated.tripType,
          TripStatus.PLANNING,
          shareToken,
          validated.interests
        ]
      );

      // Add creator as ORGANIZER in trip_members
      await client.query(
        `INSERT INTO trip_members (id, trip_id, user_id, role, joined_at, has_confirmed_attendance)
         VALUES ($1, $2, $3, $4, NOW(), true)`,
        [generateUuid(), tripId, userId, MemberTripRole.ORGANIZER]
      );

      // Initialize default trip budget
      const budgetId = generateUuid();
      await client.query(
        `INSERT INTO trip_budgets (
          id, trip_id, total_allocated, transport_budget, hotel_budget, food_budget,
          activity_budget, local_transport_budget, emergency_budget, misc_budget, currency
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'INR')`,
        [
          budgetId,
          tripId,
          validated.totalBudget,
          Math.round(validated.totalBudget * 0.28),
          Math.round(validated.totalBudget * 0.32),
          Math.round(validated.totalBudget * 0.18),
          Math.round(validated.totalBudget * 0.12),
          Math.round(validated.totalBudget * 0.06),
          Math.round(validated.totalBudget * 0.04),
          0
        ]
      );
    });

    return this.getTripById(tripId, userId);
  }

  static async getUserTrips(userId: string): Promise<Trip[]> {
    const res = await db.query<Trip>(
      `SELECT t.* FROM trips t
       INNER JOIN trip_members tm ON tm.trip_id = t.id
       WHERE tm.user_id = $1 AND t.deleted_at IS NULL
       ORDER BY t.start_date ASC`,
      [userId]
    );
    return res.rows;
  }

  static async getTripById(tripId: string, userId: string): Promise<Trip> {
    const res = await db.query<Trip>(
      'SELECT * FROM trips WHERE id = $1 AND deleted_at IS NULL LIMIT 1',
      [tripId]
    );
    const trip = res.rows[0];
    if (!trip) {
      throw new NotFoundException(`Trip with ID ${tripId} not found`);
    }

    // Verify member access
    const memberRes = await db.query(
      'SELECT id FROM trip_members WHERE trip_id = $1 AND user_id = $2 LIMIT 1',
      [tripId, userId]
    );
    if (memberRes.rows.length === 0 && !trip.isPublic) {
      throw new ForbiddenException('You do not have permission to view this trip');
    }

    return trip;
  }

  static async updateTrip(tripId: string, userId: string, body: unknown): Promise<Trip> {
    const trip = await this.getTripById(tripId, userId);

    // Verify organizer permission
    const memberRes = await db.query<{ role: MemberTripRole }>(
      'SELECT role FROM trip_members WHERE trip_id = $1 AND user_id = $2 LIMIT 1',
      [tripId, userId]
    );
    const role = memberRes.rows[0]?.role;
    if (role !== MemberTripRole.ORGANIZER && role !== MemberTripRole.CO_ORGANIZER) {
      throw new ForbiddenException('Only trip organizers can modify trip details');
    }

    const validated = UpdateTripSchema.parse(body);

    await db.query(
      `UPDATE trips SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        start_date = COALESCE($3, start_date),
        end_date = COALESCE($4, end_date),
        traveler_count = COALESCE($5, traveler_count),
        total_budget = COALESCE($6, total_budget),
        updated_at = NOW()
       WHERE id = $7`,
      [
        validated.title || null,
        validated.description || null,
        validated.startDate || null,
        validated.endDate || null,
        validated.travelerCount || null,
        validated.totalBudget || null,
        tripId
      ]
    );

    return this.getTripById(tripId, userId);
  }

  static async deleteTrip(tripId: string, userId: string): Promise<void> {
    const trip = await this.getTripById(tripId, userId);
    if (trip.organizerId !== userId) {
      throw new ForbiddenException('Only the principal trip organizer can delete this trip');
    }

    await db.query('UPDATE trips SET deleted_at = NOW() WHERE id = $1', [tripId]);
  }

  static async duplicateTrip(tripId: string, userId: string): Promise<Trip> {
    const original = await this.getTripById(tripId, userId);

    return this.createTrip(userId, {
      title: `${original.title} (Copy)`,
      description: original.description,
      originCity: original.originCity,
      destinationCity: original.destinationCity,
      startDate: original.startDate.toISOString().split('T')[0],
      endDate: original.endDate.toISOString().split('T')[0],
      travelerCount: original.travelerCount,
      totalBudget: original.totalBudget,
      tripType: original.tripType,
      interests: original.tags || ['Beaches', 'Food']
    });
  }

  static async inviteMember(tripId: string, inviterUserId: string, body: unknown): Promise<{ inviteCode: string }> {
    const trip = await this.getTripById(tripId, inviterUserId);
    const validated = InviteMemberSchema.parse(body);

    const inviteCode = generateUuid().replace(/-/g, '').slice(0, 8).toUpperCase();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7-day validity

    await db.query(
      `INSERT INTO trip_invitations (
        id, trip_id, inviter_id, invitee_email, invite_code, role, status, expires_at, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())`,
      [
        generateUuid(),
        tripId,
        inviterUserId,
        validated.email.toLowerCase(),
        inviteCode,
        validated.role,
        InvitationStatus.PENDING,
        expiresAt
      ]
    );

    return { inviteCode };
  }

  static async getTripMembers(tripId: string, userId: string): Promise<TripMember[]> {
    await this.getTripById(tripId, userId);
    const res = await db.query<TripMember>(
      'SELECT * FROM trip_members WHERE trip_id = $1 ORDER BY joined_at ASC',
      [tripId]
    );
    return res.rows;
  }
}
