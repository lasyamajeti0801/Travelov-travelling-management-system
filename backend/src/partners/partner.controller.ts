import { TravelovRouter } from '../common/router';
import { PartnerService, RegisterPartnerDto } from './partner.service';
import { UserRole } from '@travelov/types';
import { AuthGuard, RoleGuard } from '../security/security.guard';

export function registerPartnerRoutes(router: TravelovRouter): void {
  // Register as partner: POST /api/partners/register
  router.post(
    '/api/partners/register',
    async req => {
      const ip = req.ip || '127.0.0.1';
      const userAgent = (req.headers['user-agent'] as string) || 'Travelov Client';
      return PartnerService.registerPartner(req.user!.userId, req.body as unknown as RegisterPartnerDto, ip, userAgent);
    },
    AuthGuard
  );

  // Get partner profile: GET /api/partners/profile
  router.get(
    '/api/partners/profile',
    async req => {
      return PartnerService.getPartnerProfile(req.user!.userId);
    },
    AuthGuard,
    RoleGuard(UserRole.PARTNER, UserRole.ADMIN, UserRole.SUPER_ADMIN)
  );

  // Update partner profile: PUT /api/partners/profile
  router.put(
    '/api/partners/profile',
    async req => {
      return PartnerService.updatePartnerProfile(req.user!.userId, req.body as Partial<RegisterPartnerDto>);
    },
    AuthGuard,
    RoleGuard(UserRole.PARTNER, UserRole.ADMIN, UserRole.SUPER_ADMIN)
  );

  // Get partner dashboard metrics: GET /api/partners/metrics
  router.get(
    '/api/partners/metrics',
    async req => {
      return PartnerService.getPartnerMetrics(req.user!.userId);
    },
    AuthGuard,
    RoleGuard(UserRole.PARTNER, UserRole.ADMIN, UserRole.SUPER_ADMIN)
  );
}
