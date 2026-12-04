import { Middleware } from '../common/router';
import { HttpException } from '../common/http.exceptions';
import { redis } from '@travelov/database';

export function RateLimiter(maxRequests = 100, windowSeconds = 60): Middleware {
  return async (req, res, next) => {
    const ip = req.socket.remoteAddress || '127.0.0.1';
    const key = `ratelimit:${ip}:${req.path}`;

    const count = await redis.increment(key, windowSeconds);

    res.setHeader('X-RateLimit-Limit', maxRequests);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, maxRequests - count));

    if (count > maxRequests) {
      throw new HttpException(429, 'Too many requests. Please slow down.', 'RATE_LIMIT_EXCEEDED');
    }

    await next();
  };
}
