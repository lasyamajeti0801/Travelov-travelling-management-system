import { UserRole } from '@travelov/types';
import { ExtendedRequest, Middleware } from '../common/router';
import { UnauthorizedException, ForbiddenException } from '../common/http.exceptions';
import { JwtService } from './jwt.service';

export const AuthGuard: Middleware = async (req: ExtendedRequest, _, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedException('Missing or invalid Authorization header');
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    throw new UnauthorizedException('Bearer token missing');
  }

  const payload = JwtService.verifyAccessToken(token);
  req.user = {
    userId: payload.sub,
    email: payload.email,
    roles: payload.roles,
    sessionId: payload.sessionId
  };

  await next();
};

export function RoleGuard(...allowedRoles: UserRole[]): Middleware {
  return async (req: ExtendedRequest, _, next) => {
    if (!req.user) {
      throw new UnauthorizedException('Authentication required prior to role evaluation');
    }

    const hasAllowedRole = req.user.roles.some(role => allowedRoles.includes(role));
    if (!hasAllowedRole) {
      throw new ForbiddenException(`Access denied. Required roles: ${allowedRoles.join(', ')}`);
    }

    await next();
  };
}
