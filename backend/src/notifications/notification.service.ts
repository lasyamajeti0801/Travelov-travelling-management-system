import { Notification, NotificationType, NotificationChannel } from '@travelov/types';
import { db } from '@travelov/database';
import { generateUuid } from '@travelov/utilities';
import { NotFoundException } from '../common/http.exceptions';

export class NotificationService {
  /**
   * Dispatches and stores an in-app and simulated channel notification
   */
  static async sendNotification(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    channel: NotificationChannel = NotificationChannel.IN_APP,
    actionUrl?: string,
    metadata?: Record<string, unknown>
  ): Promise<Notification> {
    const id = generateUuid();

    await db.query(
      `INSERT INTO notifications (
        id, user_id, type, channel, title, message, action_url, is_read, metadata, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, false, $8, NOW())`,
      [
        id,
        userId,
        type,
        channel,
        title,
        message,
        actionUrl || null,
        metadata ? JSON.stringify(metadata) : null
      ]
    );

    const res = await db.query<Notification>('SELECT * FROM notifications WHERE id = $1', [id]);
    return res.rows[0]!;
  }

  /**
   * Retrieves notifications for a user, newest first
   */
  static async getUserNotifications(userId: string, unreadOnly = false): Promise<Notification[]> {
    const query = unreadOnly
      ? 'SELECT * FROM notifications WHERE user_id = $1 AND is_read = false ORDER BY created_at DESC LIMIT 50'
      : 'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50';

    const res = await db.query<Notification>(query, [userId]);
    return res.rows;
  }

  /**
   * Counts unread notifications
   */
  static async getUnreadCount(userId: string): Promise<number> {
    const res = await db.query<{ count: string }>(
      'SELECT COUNT(*) as count FROM notifications WHERE user_id = $1 AND is_read = false',
      [userId]
    );
    return parseInt(res.rows[0]?.count || '0', 10);
  }

  /**
   * Marks single notification as read
   */
  static async markAsRead(notificationId: string, userId: string): Promise<{ message: string }> {
    const res = await db.query('SELECT user_id FROM notifications WHERE id = $1', [notificationId]);
    if (res.rows.length === 0) {
      throw new NotFoundException(`Notification with ID '${notificationId}' not found`);
    }

    await db.query(
      'UPDATE notifications SET is_read = true WHERE id = $1 AND user_id = $2',
      [notificationId, userId]
    );

    return { message: 'Notification marked as read' };
  }

  /**
   * Marks all notifications as read for a user
   */
  static async markAllAsRead(userId: string): Promise<{ message: string }> {
    await db.query('UPDATE notifications SET is_read = true WHERE user_id = $1', [userId]);
    return { message: 'All notifications marked as read' };
  }
}
