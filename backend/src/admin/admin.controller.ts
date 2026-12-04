import { TravelovRouter } from '../common/router';
import { AdminService } from './admin.service';
import { UserRole, AccountStatus } from '@travelov/types';
import { AuthGuard, RoleGuard } from '../security/security.guard';

export function registerAdminRoutes(router: TravelovRouter): void {
  // List users: GET /api/admin/users
  router.get(
    '/api/admin/users',
    async req => {
      const search = req.query.search;
      const role = req.query.role;
      const limit = parseInt(req.query.limit || '50', 10);
      const offset = parseInt(req.query.offset || '0', 10);
      return AdminService.listUsers(search, role, limit, offset);
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );

  // Update account status: PUT /api/admin/users/:id/status
  router.put(
    '/api/admin/users/:id/status',
    async req => {
      const ip = req.ip || '127.0.0.1';
      const userAgent = (req.headers['user-agent'] as string) || 'Travelov Admin Client';
      const body = req.body as { status: AccountStatus; reason?: string };
      return AdminService.updateUserStatus(
        req.params.id!,
        body.status,
        body.reason || 'Admin action',
        req.user!.userId,
        ip,
        userAgent
      );
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );

  // Update account roles: PUT /api/admin/users/:id/roles
  router.put(
    '/api/admin/users/:id/roles',
    async req => {
      const ip = req.ip || '127.0.0.1';
      const userAgent = (req.headers['user-agent'] as string) || 'Travelov Admin Client';
      const body = req.body as { roles: UserRole[] };
      return AdminService.updateUserRoles(
        req.params.id!,
        body.roles,
        req.user!.userId,
        ip,
        userAgent
      );
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN)
  );

  // Get system configs: GET /api/admin/configs
  router.get(
    '/api/admin/configs',
    async () => {
      return AdminService.getSystemConfigs();
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );

  // Update system config: PUT /api/admin/configs/:key
  router.put(
    '/api/admin/configs/:key',
    async req => {
      const body = req.body as { value: string };
      return AdminService.setSystemConfig(req.params.key!, body.value, req.user!.userId);
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN)
  );

  // Get audit logs: GET /api/admin/audit-logs
  router.get(
    '/api/admin/audit-logs',
    async req => {
      const moduleName = req.query.module;
      const limit = parseInt(req.query.limit || '50', 10);
      return AdminService.getAuditLogs(moduleName, limit);
    },
    AuthGuard,
    RoleGuard(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  );
}
