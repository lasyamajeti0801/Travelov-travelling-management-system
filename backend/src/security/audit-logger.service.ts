import { db } from '@travelov/database';
import { TravelovLogger, generateUuid } from '@travelov/utilities';

const logger = new TravelovLogger('AuditLogger');

export interface AuditLogParams {
  actorUserId?: string;
  actorEmail?: string;
  actorRole?: string;
  action: string;
  module: string;
  targetId?: string;
  ipAddress: string;
  userAgent: string;
  previousState?: Record<string, unknown>;
  newState?: Record<string, unknown>;
}

export class AuditLoggerService {
  static async log(params: AuditLogParams): Promise<void> {
    try {
      const id = generateUuid();
      await db.query(
        `INSERT INTO audit_logs (
          id, actor_user_id, actor_email, actor_role, action, module, target_id,
          ip_address, user_agent, previous_state, new_state, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW())`,
        [
          id,
          params.actorUserId || null,
          params.actorEmail || null,
          params.actorRole || null,
          params.action,
          params.module,
          params.targetId || null,
          params.ipAddress,
          params.userAgent,
          params.previousState ? JSON.stringify(params.previousState) : null,
          params.newState ? JSON.stringify(params.newState) : null
        ]
      );
      logger.info(`Audit: [${params.module}] ${params.action} by ${params.actorEmail || 'Anonymous'}`);
    } catch (err) {
      logger.error('Failed to write audit log', err as Error);
    }
  }
}
