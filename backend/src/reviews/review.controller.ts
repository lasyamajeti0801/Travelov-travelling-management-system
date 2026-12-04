import { TravelovRouter } from '../common/router';
import { ReviewService } from './review.service';
import { ReviewTargetType, ModerationStatus, UserRole } from '@travelov/types';
import { AuthGuard, RoleGuard } from '../security/security.guard';

export function registerReviewRoutes(router: TravelovRouter): void {
  // Submit review: POST /api/reviews
  router.post(
    '/api/reviews',
    async req => {
      const ip = req.ip || '127.0.0.1';
      const userAgent = (req.headers['user-agent'] as string) || 'Travelov Client';
      return ReviewService.createReview(req.user!.userId, req.body, ip, userAgent);
    },
    AuthGuard
  );

  // List reviews for target: GET /api/reviews/:targetType/:targetId
  router.get(
    '/api/reviews/:targetType/:targetId',
    async req => {
      const targetType = req.params.targetType as ReviewTargetType;
      const targetId = req.params.targetId!;
      return ReviewService.getTargetReviews(targetType, targetId);
    }
  );

  // Upvote review: POST /api/reviews/:id/helpful
  router.post(
    '/api/reviews/:id/helpful',
    async req => {
      return ReviewService.voteHelpful(req.params.id!, req.user!.userId);
    },
    AuthGuard
  );

  // Get moderation queue: GET /api/reviews/moderation/queue
  router.get(
    '/api/reviews/moderation/queue',
    async req => {
      const status = (req.query.status as ModerationStatus) || ModerationStatus.PENDING;
      return ReviewService.getModerationQueue(status);
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );

  // Moderate review: POST /api/reviews/:id/moderate
  router.post(
    '/api/reviews/:id/moderate',
    async req => {
      const body = req.body as { status: ModerationStatus; notes?: string };
      return ReviewService.moderateReview(req.params.id!, body.status, body.notes);
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );
}
