import { User, UserRole, AccountStatus, SystemConfigParameter, AuditLogRecord } from '@travelov/types';
import { db } from '@travelov/database';
import { NotFoundException, BadRequestException } from '../common/http.exceptions';
import { AuditLoggerService } from '../security/audit-logger.service';

export class AdminService {
  /**
   * Retrieves paginated user list with filtering
   */
  static async listUsers(search?: string, role?: string, limit = 50, offset = 0): Promise<{ users: User[]; total: number }> {
    let whereClause = 'WHERE 1=1';
    const params: unknown[] = [];

    if (search) {
      params.push(`%${search.toLowerCase()}%`);
      whereClause += ` AND (LOWER(email) LIKE $${params.length} OR LOWER(first_name) LIKE $${params.length} OR LOWER(last_name) LIKE $${params.length})`;
    }

    if (role) {
      params.push(role);
      whereClause += ` AND $${params.length} = ANY(roles)`;
    }

    const countRes = await db.query<{ count: string }>(`SELECT COUNT(*) as count FROM users ${whereClause}`, params);
    const total = parseInt(countRes.rows[0]?.count || '0', 10);

    params.push(limit, offset);
    const usersRes = await db.query<User>(
      `SELECT id, email, first_name, last_name, phone_number, roles, status, email_verified,
              phone_verified, avatar_url, preferred_currency, home_city, created_at, updated_at
       FROM users ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return { users: usersRes.rows, total };
  }

  /**
   * Updates an account's operational status (ACTIVE, SUSPENDED, LOCKED, DEACTIVATED)
   */
  static async updateUserStatus(
    targetUserId: string,
    status: AccountStatus,
    reason: string,
    adminUserId: string,
    ip: string,
    userAgent: string
  ): Promise<User> {
    const userRes = await db.query<User>('SELECT * FROM users WHERE id = $1', [targetUserId]);
    if (userRes.rows.length === 0) {
      throw new NotFoundException(`User '${targetUserId}' not found`);
    }

    await db.query(
      'UPDATE users SET status = $1, updated_at = NOW() WHERE id = $2',
      [status, targetUserId]
    );

    await AuditLoggerService.log({
      actorUserId: adminUserId,
      action: 'USER_STATUS_UPDATED',
      module: 'ADMIN_USERS',
      targetId: targetUserId,
      ipAddress: ip,
      userAgent,
      newState: { status, reason }
    });

    const updated = await db.query<User>('SELECT * FROM users WHERE id = $1', [targetUserId]);
    return updated.rows[0]!;
  }

  /**
   * Modifies role assignments for a user
   */
  static async updateUserRoles(
    targetUserId: string,
    roles: UserRole[],
    adminUserId: string,
    ip: string,
    userAgent: string
  ): Promise<User> {
    const userRes = await db.query<User>('SELECT * FROM users WHERE id = $1', [targetUserId]);
    if (userRes.rows.length === 0) {
      throw new NotFoundException(`User '${targetUserId}' not found`);
    }

    await db.query(
      'UPDATE users SET roles = $1, updated_at = NOW() WHERE id = $2',
      [roles, targetUserId]
    );

    await AuditLoggerService.log({
      actorUserId: adminUserId,
      action: 'USER_ROLES_UPDATED',
      module: 'ADMIN_USERS',
      targetId: targetUserId,
      ipAddress: ip,
      userAgent,
      newState: { roles }
    });

    const updated = await db.query<User>('SELECT * FROM users WHERE id = $1', [targetUserId]);
    return updated.rows[0]!;
  }

  /**
   * Returns system dynamic configuration table
   */
  static async getSystemConfigs(): Promise<SystemConfigParameter[]> {
    const res = await db.query<SystemConfigParameter>(
      'SELECT * FROM system_configs ORDER BY category, key'
    );
    return res.rows;
  }

  /**
   * Updates an editable configuration setting
   */
  static async setSystemConfig(
    key: string,
    value: string,
    adminUserId: string
  ): Promise<SystemConfigParameter> {
    const check = await db.query<SystemConfigParameter>('SELECT * FROM system_configs WHERE key = $1', [key]);
    if (check.rows.length === 0) {
      throw new NotFoundException(`Configuration parameter '${key}' not found`);
    }

    if (!check.rows[0]?.isEditable) {
      throw new BadRequestException(`Configuration parameter '${key}' is system-locked and cannot be edited`);
    }

    await db.query(
      'UPDATE system_configs SET value = $1, updated_at = NOW(), updated_by = $2 WHERE key = $3',
      [value, adminUserId, key]
    );

    const res = await db.query<SystemConfigParameter>('SELECT * FROM system_configs WHERE key = $1', [key]);
    return res.rows[0]!;
  }

  /**
   * Retrieves security audit logs for compliance reviews
   */
  static async getAuditLogs(module?: string, limit = 50): Promise<AuditLogRecord[]> {
    const query = module
      ? 'SELECT * FROM audit_logs WHERE module = $1 ORDER BY created_at DESC LIMIT $2'
      : 'SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT $1';

    const params = module ? [module, limit] : [limit];
    const res = await db.query<AuditLogRecord>(query, params);
    return res.rows;
  }
}
