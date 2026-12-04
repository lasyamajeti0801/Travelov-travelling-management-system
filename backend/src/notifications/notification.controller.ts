import { TravelovRouter } from '../common/router';
import { NotificationService } from './notification.service';
import { AuthGuard } from '../security/security.guard';

export function registerNotificationRoutes(router: TravelovRouter): void {
  // Get notifications: GET /api/notifications
  router.get(
    '/api/notifications',
    async req => {
      const unreadOnly = req.query.unread === 'true';
      return NotificationService.getUserNotifications(req.user!.userId, unreadOnly);
    },
    AuthGuard
  );

  // Get unread count: GET /api/notifications/unread-count
  router.get(
    '/api/notifications/unread-count',
    async req => {
      const count = await NotificationService.getUnreadCount(req.user!.userId);
      return { unreadCount: count };
    },
    AuthGuard
  );

  // Mark notification as read: POST /api/notifications/:id/read
  router.post(
    '/api/notifications/:id/read',
    async req => {
      return NotificationService.markAsRead(req.params.id!, req.user!.userId);
    },
    AuthGuard
  );

  // Mark all as read: POST /api/notifications/read-all
  router.post(
    '/api/notifications/read-all',
    async req => {
      return NotificationService.markAllAsRead(req.user!.userId);
    },
    AuthGuard
  );
}
