export interface AppConfig {
  env: 'development' | 'test' | 'production';
  port: number;
  appName: string;
  appUrl: string;
  apiUrl: string;
  database: {
    url: string;
    host: string;
    port: number;
    name: string;
    user: string;
    poolMin: number;
    poolMax: number;
  };
  redis: {
    url: string;
    host: string;
    port: number;
    ttlSeconds: number;
  };
  jwt: {
    secret: string;
    expiresIn: number;
    refreshSecret: string;
    refreshExpiresIn: number;
  };
  security: {
    bcryptRounds: number;
    maxLoginAttempts: number;
    lockoutMinutes: number;
  };
  simulation: {
    paymentLatencyMs: number;
    simulateNotifications: boolean;
    instantBookingConfirm: boolean;
    simulateTransitTracking: boolean;
  };
}

export function loadConfiguration(): AppConfig {
  return {
    env: (process.env.NODE_ENV as AppConfig['env']) || 'development',
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : 4000,
    appName: process.env.APP_NAME || 'TRAVELOV',
    appUrl: process.env.APP_URL || 'http://localhost:3000',
    apiUrl: process.env.API_URL || 'http://localhost:4000',
    database: {
      url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/travelov_db',
      host: process.env.DATABASE_HOST || 'localhost',
      port: process.env.DATABASE_PORT ? parseInt(process.env.DATABASE_PORT, 10) : 5432,
      name: process.env.DATABASE_NAME || 'travelov_db',
      user: process.env.DATABASE_USER || 'postgres',
      poolMin: process.env.DATABASE_POOL_MIN ? parseInt(process.env.DATABASE_POOL_MIN, 10) : 5,
      poolMax: process.env.DATABASE_POOL_MAX ? parseInt(process.env.DATABASE_POOL_MAX, 10) : 20
    },
    redis: {
      url: process.env.REDIS_URL || 'redis://localhost:6379/0',
      host: process.env.REDIS_HOST || 'localhost',
      port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT, 10) : 6379,
      ttlSeconds: process.env.CACHE_TTL_SECONDS ? parseInt(process.env.CACHE_TTL_SECONDS, 10) : 3600
    },
    jwt: {
      secret: process.env.JWT_SECRET || 'travelov-super-secret-jwt-signing-key-production-grade-256bit',
      expiresIn: process.env.JWT_EXPIRATION ? parseInt(process.env.JWT_EXPIRATION, 10) : 86400,
      refreshSecret: process.env.JWT_REFRESH_SECRET || 'travelov-super-secret-refresh-token-signing-key-512bit',
      refreshExpiresIn: process.env.JWT_REFRESH_EXPIRATION ? parseInt(process.env.JWT_REFRESH_EXPIRATION, 10) : 604800
    },
    security: {
      bcryptRounds: process.env.BCRYPT_SALT_ROUNDS ? parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) : 12,
      maxLoginAttempts: process.env.MAX_LOGIN_ATTEMPTS ? parseInt(process.env.MAX_LOGIN_ATTEMPTS, 10) : 5,
      lockoutMinutes: process.env.ACCOUNT_LOCKOUT_MINUTES ? parseInt(process.env.ACCOUNT_LOCKOUT_MINUTES, 10) : 15
    },
    simulation: {
      paymentLatencyMs: process.env.SIMULATE_PAYMENT_LATENCY_MS ? parseInt(process.env.SIMULATE_PAYMENT_LATENCY_MS, 10) : 300,
      simulateNotifications: process.env.SIMULATE_NOTIFICATION_DISPATCH !== 'false',
      instantBookingConfirm: process.env.SIMULATE_INSTANT_BOOKING_CONFIRMATION !== 'false',
      simulateTransitTracking: process.env.SIMULATE_TRANSIT_LIVE_TRACKING !== 'false'
    }
  };
}
