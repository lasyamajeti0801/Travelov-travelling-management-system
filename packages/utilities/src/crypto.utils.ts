import * as crypto from 'crypto';

/**
 * Generates a high-entropy cryptographically secure random UUID v4.
 */
export function generateUuid(): string {
  return crypto.randomUUID();
}

/**
 * Generates an uppercase alphanumeric booking reference code (e.g. TRV-7A9B-8X2F).
 */
export function generateBookingReference(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let p1 = '';
  let p2 = '';
  const bytes = crypto.randomBytes(8);
  for (let i = 0; i < 4; i++) {
    p1 += chars[bytes[i]! % chars.length];
    p2 += chars[bytes[i + 4]! % chars.length];
  }
  return `TRV-${p1}-${p2}`;
}

/**
 * Computes SHA-256 hash string for checksums and session tokens.
 */
export function sha256(content: string): string {
  return crypto.createHash('sha256').update(content).digest('hex');
}

/**
 * Generates a random alphanumeric invitation token.
 */
export function generateInviteToken(): string {
  return crypto.randomBytes(16).toString('hex');
}
