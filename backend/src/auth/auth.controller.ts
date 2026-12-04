import { TravelovRouter } from '../common/router';
import { AuthService } from './auth.service';
import { AuthGuard } from '../security/security.guard';
import { RateLimiter } from '../security/rate-limiter';
import { db } from '@travelov/database';
import { NotFoundException } from '../common/http.exceptions';
import { User } from '@travelov/types';

export function registerAuthRoutes(router: TravelovRouter): void {
  // Register: POST /api/auth/register (Rate-limited to 20/min)
  router.post(
    '/api/auth/register',
    async req => {
      const ip = req.socket.remoteAddress || '127.0.0.1';
      const userAgent = req.headers['user-agent'] || 'Unknown';
      return AuthService.register(req.body, ip, userAgent);
    },
    RateLimiter(20, 60)
  );

  // Login: POST /api/auth/login (Rate-limited to 10/min to prevent brute-force)
  router.post(
    '/api/auth/login',
    async req => {
      const ip = req.socket.remoteAddress || '127.0.0.1';
      const userAgent = req.headers['user-agent'] || 'Unknown';
      return AuthService.login(req.body, ip, userAgent);
    },
    RateLimiter(10, 60)
  );

  // Refresh token: POST /api/auth/refresh
  router.post('/api/auth/refresh', async req => {
    const refreshToken = (req.body.refreshToken as string) || '';
    return AuthService.refreshTokens(refreshToken);
  });

  // Current user: GET /api/auth/me (Protected by AuthGuard)
  router.get(
    '/api/auth/me',
    async req => {
      const userId = req.user!.userId;
      const res = await db.query<User>(
        'SELECT id, email, first_name, last_name, display_name, phone_number, roles, status, created_at FROM users WHERE id = $1',
        [userId]
      );
      if (res.rows.length === 0) {
        throw new NotFoundException('User not found');
      }
      return res.rows[0];
    },
    AuthGuard
  );

  // Logout: POST /api/auth/logout
  router.post(
    '/api/auth/logout',
    async req => {
      await AuthService.logout(req.user!.sessionId);
      return { message: 'Logged out successfully' };
    },
    AuthGuard
  );
}
