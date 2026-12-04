import * as crypto from 'crypto';
import { User, UserRole, AccountStatus, AuthResponse } from '@travelov/types';
import { RegisterUserSchema, LoginUserSchema } from '@travelov/validation';
import { db, redis } from '@travelov/database';
import { generateUuid, sha256 } from '@travelov/utilities';
import { BadRequestException, UnauthorizedException, ConflictException } from '../common/http.exceptions';
import { JwtService } from '../security/jwt.service';
import { AuditLoggerService } from '../security/audit-logger.service';

export class AuthService {
  private static hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return `${salt}:${hash}`;
  }

  private static verifyPassword(password: string, storedHash: string): boolean {
    const [salt, originalHash] = storedHash.split(':');
    if (!salt || !originalHash) return false;
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return hash === originalHash;
  }

  static async register(body: unknown, ip: string, userAgent: string): Promise<AuthResponse> {
    const validated = RegisterUserSchema.parse(body);

    // Check email uniqueness
    const existing = await db.query<User>('SELECT id FROM users WHERE email = $1 LIMIT 1', [validated.email.toLowerCase()]);
    if (existing.rows.length > 0) {
      throw new ConflictException('User with this email address already exists');
    }

    const userId = generateUuid();
    const passwordHash = this.hashPassword(validated.password);
    const displayName = `${validated.firstName} ${validated.lastName}`.trim();

    await db.transaction(async client => {
      await client.query(
        `INSERT INTO users (
          id, email, password_hash, first_name, last_name, display_name,
          phone_number, status, is_email_verified, failed_login_attempts, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW())`,
        [
          userId,
          validated.email.toLowerCase(),
          passwordHash,
          validated.firstName,
          validated.lastName,
          displayName,
          validated.phoneNumber || null,
          AccountStatus.ACTIVE,
          false,
          0
        ]
      );

      // Assign default TRAVELER role
      await client.query('INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2)', [userId, UserRole.TRAVELER]);

      // Initialize default user wallet with ₹1,000 welcome credits
      const walletId = generateUuid();
      await client.query(
        'INSERT INTO user_wallets (id, user_id, balance, currency, locked_amount, is_active) VALUES ($1, $2, 1000, $3, 0, true)',
        [walletId, userId, 'INR']
      );

      // Record welcome credit ledger
      await client.query(
        'INSERT INTO wallet_ledger (id, wallet_id, transaction_type, amount, balance_before, balance_after, description) VALUES ($1, $2, $3, 1000, 0, 1000, $4)',
        [generateUuid(), walletId, 'CREDIT_TOPUP', 'Travelov Welcome Bonus Credits']
      );
    });

    const sessionId = generateUuid();
    const tokens = JwtService.generateTokens(userId, validated.email.toLowerCase(), [UserRole.TRAVELER], sessionId);

    // Cache session in Redis
    await redis.set(`session:${sessionId}`, { userId, tokenHash: sha256(tokens.accessToken) }, 86400);

    await AuditLoggerService.log({
      actorUserId: userId,
      actorEmail: validated.email,
      actorRole: UserRole.TRAVELER,
      action: 'USER_REGISTERED',
      module: 'AUTH',
      targetId: userId,
      ipAddress: ip,
      userAgent
    });

    const user: Omit<User, 'passwordHash'> = {
      id: userId,
      email: validated.email.toLowerCase(),
      firstName: validated.firstName,
      lastName: validated.lastName,
      displayName,
      phoneNumber: validated.phoneNumber,
      roles: [UserRole.TRAVELER],
      status: AccountStatus.ACTIVE,
      isEmailVerified: false,
      isPhoneVerified: false,
      failedLoginAttempts: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return { user, tokens };
  }

  static async login(body: unknown, ip: string, userAgent: string): Promise<AuthResponse> {
    const validated = LoginUserSchema.parse(body);

    const userRes = await db.query<User>(
      'SELECT * FROM users WHERE email = $1 AND deleted_at IS NULL LIMIT 1',
      [validated.email.toLowerCase()]
    );
    const user = userRes.rows[0];

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Check account lockout
    if (user.lockedUntil && new Date() < new Date(user.lockedUntil)) {
      throw new UnauthorizedException('Account is temporarily locked due to excessive failed attempts. Try again later.');
    }

    const isValid = this.verifyPassword(validated.password, user.passwordHash);
    if (!isValid) {
      const attempts = (user.failedLoginAttempts || 0) + 1;
      let lockDate: Date | null = null;
      if (attempts >= 5) {
        lockDate = new Date(Date.now() + 15 * 60 * 1000); // 15-min lockout
      }

      await db.query(
        'UPDATE users SET failed_login_attempts = $1, locked_until = $2 WHERE id = $3',
        [attempts, lockDate, user.id]
      );

      await db.query(
        'INSERT INTO login_history (id, user_id, ip_address, user_agent, is_successful, failure_reason) VALUES ($1, $2, $3, $4, false, $5)',
        [generateUuid(), user.id, ip, userAgent, 'INVALID_CREDENTIALS']
      );

      throw new UnauthorizedException('Invalid email or password');
    }

    // Reset failed attempts upon successful login
    await db.query(
      'UPDATE users SET failed_login_attempts = 0, locked_until = NULL, last_login_at = NOW() WHERE id = $1',
      [user.id]
    );

    const sessionId = generateUuid();
    const tokens = JwtService.generateTokens(user.id, user.email, user.roles || [UserRole.TRAVELER], sessionId);

    await redis.set(`session:${sessionId}`, { userId: user.id, tokenHash: sha256(tokens.accessToken) }, 86400);

    await db.query(
      'INSERT INTO login_history (id, user_id, ip_address, user_agent, is_successful) VALUES ($1, $2, $3, $4, true)',
      [generateUuid(), user.id, ip, userAgent]
    );

    const { passwordHash: _, ...safeUser } = user;
    return { user: safeUser, tokens };
  }

  static async refreshTokens(refreshToken: string): Promise<AuthTokens> {
    const payload = JwtService.verifyRefreshToken(refreshToken);

    const sessionData = await redis.get<{ userId: string }>(`session:${payload.sessionId}`);
    if (!sessionData || sessionData.userId !== payload.sub) {
      throw new UnauthorizedException('Session expired or revoked');
    }

    const newTokens = JwtService.generateTokens(payload.sub, payload.email, payload.roles, payload.sessionId);
    await redis.set(`session:${payload.sessionId}`, { userId: payload.sub, tokenHash: sha256(newTokens.accessToken) }, 86400);

    return newTokens;
  }

  static async logout(sessionId: string): Promise<void> {
    await redis.del(`session:${sessionId}`);
  }
}
