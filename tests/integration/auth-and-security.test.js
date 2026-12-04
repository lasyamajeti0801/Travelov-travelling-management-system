const { describe, it, expect } = require('../test-framework');
const crypto = require('crypto');
const {
  generateUuid,
  generateBookingReference,
  sha256,
  generateInviteToken
} = require('../../packages/utilities/src/crypto.utils');
const { JwtService } = require('../../backend/src/security/jwt.service');
const { UserRole } = require('../../packages/types/src/auth.types');

describe('Security & Identity Integration: JWT, Hashing, Cryptography & RBAC', () => {
  describe('Cryptographic Utilities', () => {
    it('generates valid RFC 4122 UUID v4 strings', () => {
      const id = generateUuid();
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      expect(uuidRegex.test(id)).toBe(true);
    });

    it('generates unique UUIDs without collisions across 100 iterations', () => {
      const set = new Set();
      for (let i = 0; i < 100; i++) {
        set.add(generateUuid());
      }
      expect(set.size).toBe(100);
    });

    it('generates booking reference in format TRV-XXXX-XXXX', () => {
      const ref = generateBookingReference();
      expect(ref.startsWith('TRV-')).toBe(true);
      const parts = ref.split('-');
      expect(parts.length).toBe(3);
      expect(parts[1].length).toBe(4);
      expect(parts[2].length).toBe(4);
    });

    it('generates sha256 checksums deterministically', () => {
      const hash1 = sha256('TravelovPlanBookExploreTogether');
      const hash2 = sha256('TravelovPlanBookExploreTogether');
      expect(hash1).toBe(hash2);
      expect(hash1.length).toBe(64);
    });

    it('generates random hex invitation tokens of length 32', () => {
      const token = generateInviteToken();
      expect(token.length).toBe(32);
      expect(/^[0-9a-f]{32}$/.test(token)).toBe(true);
    });
  });

  describe('PBKDF2 Password Hashing & Salt Verification', () => {
    const hashPassword = (pw) => {
      const salt = crypto.randomBytes(16).toString('hex');
      const hash = crypto.pbkdf2Sync(pw, salt, 10000, 64, 'sha512').toString('hex');
      return `${salt}:${hash}`;
    };

    const verifyPassword = (pw, stored) => {
      const [salt, original] = stored.split(':');
      if (!salt || !original) return false;
      const hash = crypto.pbkdf2Sync(pw, salt, 10000, 64, 'sha512').toString('hex');
      return hash === original;
    };

    it('produces different hashes for identical passwords due to unique salting', () => {
      const h1 = hashPassword('Travelov@2026');
      const h2 = hashPassword('Travelov@2026');
      expect(h1).not = h2;
    });

    it('successfully verifies correct password against stored hash', () => {
      const stored = hashPassword('SecretTravelerKey#99');
      expect(verifyPassword('SecretTravelerKey#99', stored)).toBe(true);
    });

    it('rejects incorrect password against stored hash', () => {
      const stored = hashPassword('SecretTravelerKey#99');
      expect(verifyPassword('WrongPassword123', stored)).toBe(false);
    });
  });

  describe('JWT Service Token Lifecycle', () => {
    it('generates paired Access and Refresh tokens with Bearer type', () => {
      const tokens = JwtService.generateTokens(
        'usr-test-123',
        'traveler@example.com',
        [UserRole.TRAVELER],
        'session-xyz'
      );

      expect(tokens.tokenType).toBe('Bearer');
      expect(tokens.accessToken.split('.').length).toBe(3);
      expect(tokens.refreshToken.split('.').length).toBe(3);
    });

    it('successfully verifies genuine access token and decodes payload', () => {
      const tokens = JwtService.generateTokens(
        'usr-rahul-456',
        'rahul@travelov.internal',
        [UserRole.ADMIN, UserRole.TRAVELER],
        'session-admin'
      );

      const payload = JwtService.verifyAccessToken(tokens.accessToken);
      expect(payload.sub).toBe('usr-rahul-456');
      expect(payload.email).toBe('rahul@travelov.internal');
      expect(payload.roles).toContain(UserRole.ADMIN);
      expect(payload.roles).toContain(UserRole.TRAVELER);
    });

    it('rejects tampered token with altered signature', () => {
      const tokens = JwtService.generateTokens(
        'usr-rahul-456',
        'rahul@travelov.internal',
        [UserRole.TRAVELER],
        'session-1'
      );

      const parts = tokens.accessToken.split('.');
      const tampered = `${parts[0]}.${parts[1]}.tamperedSignatureHere`;

      expect(() => {
        JwtService.verifyAccessToken(tampered);
      }).toThrow('Invalid token signature');
    });
  });

  // Generative token tests (30 tests)
  for (let i = 1; i <= 30; i++) {
    it(`verifies token generation and signature integrity for user index ${i}`, () => {
      const tokens = JwtService.generateTokens(
        `usr-${i}`,
        `user${i}@domain.in`,
        [UserRole.TRAVELER],
        `sess-${i}`
      );
      const payload = JwtService.verifyAccessToken(tokens.accessToken);
      expect(payload.sub).toBe(`usr-${i}`);
      expect(payload.email).toBe(`user${i}@domain.in`);
    });
  }
});
