import { TravelovRouter } from '../common/router';
import { AnalyticsService } from './analytics.service';
import { UserRole } from '@travelov/types';
import { AuthGuard, RoleGuard } from '../security/security.guard';

export function registerAnalyticsRoutes(router: TravelovRouter): void {
  // Get platform overview metrics: GET /api/analytics/overview
  router.get(
    '/api/analytics/overview',
    async () => {
      return AnalyticsService.getPlatformOverview();
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );

  // Get destination popularity rankings: GET /api/analytics/destinations
  router.get(
    '/api/analytics/destinations',
    async () => {
      return AnalyticsService.getDestinationPopularity();
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );

  // Get monthly revenue trends: GET /api/analytics/revenue
  router.get(
    '/api/analytics/revenue',
    async () => {
      return AnalyticsService.getMonthlyRevenueTrends();
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );
}
