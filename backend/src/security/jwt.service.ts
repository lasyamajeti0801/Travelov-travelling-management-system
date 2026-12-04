import * as crypto from 'crypto';
import { loadConfiguration } from '@travelov/configuration';
import { JwtTokenPayload, AuthTokens, UserRole } from '@travelov/types';
import { UnauthorizedException } from '../common/http.exceptions';

const config = loadConfiguration();

export class JwtService {
  private static base64UrlEncode(str: string): string {
    return Buffer.from(str)
      .toString('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }

  private static base64UrlDecode(str: string): string {
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    return Buffer.from(base64, 'base64').toString('utf-8');
  }

  static generateTokens(userId: string, email: string, roles: UserRole[], sessionId: string): AuthTokens {
    const nowSec = Math.floor(Date.now() / 1000);
    const accessExp = nowSec + config.jwt.expiresIn;
    const refreshExp = nowSec + config.jwt.refreshExpiresIn;

    const accessPayload: JwtTokenPayload = {
      sub: userId,
      email,
      roles,
      sessionId,
      iat: nowSec,
      exp: accessExp
    };

    const refreshPayload: JwtTokenPayload = {
      sub: userId,
      email,
      roles,
      sessionId,
      iat: nowSec,
      exp: refreshExp
    };

    const accessToken = this.signToken(accessPayload, config.jwt.secret);
    const refreshToken = this.signToken(refreshPayload, config.jwt.refreshSecret);

    return {
      accessToken,
      refreshToken,
      expiresIn: config.jwt.expiresIn,
      tokenType: 'Bearer'
    };
  }

  private static signToken(payload: JwtTokenPayload, secret: string): string {
    const header = { alg: 'HS256', typ: 'JWT' };
    const encodedHeader = this.base64UrlEncode(JSON.stringify(header));
    const encodedPayload = this.base64UrlEncode(JSON.stringify(payload));
    const dataToSign = `${encodedHeader}.${encodedPayload}`;

    const signature = crypto
      .createHmac('sha256', secret)
      .update(dataToSign)
      .digest('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

    return `${dataToSign}.${signature}`;
  }

  static verifyAccessToken(token: string): JwtTokenPayload {
    return this.verifyToken(token, config.jwt.secret);
  }

  static verifyRefreshToken(token: string): JwtTokenPayload {
    return this.verifyToken(token, config.jwt.refreshSecret);
  }

  private static verifyToken(token: string, secret: string): JwtTokenPayload {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new UnauthorizedException('Invalid token format');
    }

    const [headerB64, payloadB64, signatureB64] = parts;
    const expectedSig = crypto
      .createHmac('sha256', secret)
      .update(`${headerB64}.${payloadB64}`)
      .digest('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

    if (signatureB64 !== expectedSig) {
      throw new UnauthorizedException('Invalid token signature');
    }

    const payloadJson = this.base64UrlDecode(payloadB64!);
    const payload: JwtTokenPayload = JSON.parse(payloadJson);

    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < nowSec) {
      throw new UnauthorizedException('Token has expired');
    }

    return payload;
  }
}
