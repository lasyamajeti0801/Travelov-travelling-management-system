import { loadConfiguration } from '@travelov/configuration';
import { TravelovLogger } from '@travelov/utilities';

const config = loadConfiguration();
const logger = new TravelovLogger('RedisClient');

export class RedisCacheClient {
  private static instance: RedisCacheClient;
  private memoryStore = new Map<string, { value: string; expiresAt: number | null }>();
  private isConnected = false;

  private constructor() {}

  public static getInstance(): RedisCacheClient {
    if (!RedisCacheClient.instance) {
      RedisCacheClient.instance = new RedisCacheClient();
    }
    return RedisCacheClient.instance;
  }

  public async connect(): Promise<void> {
    if (this.isConnected) return;
    logger.info(`Connecting to Redis at ${config.redis.host}:${config.redis.port}`);
    this.isConnected = true;
  }

  public async get<T = unknown>(key: string): Promise<T | null> {
    const entry = this.memoryStore.get(key);
    if (!entry) return null;

    if (entry.expiresAt && Date.now() > entry.expiresAt) {
      this.memoryStore.delete(key);
      return null;
    }

    try {
      return JSON.parse(entry.value) as T;
    } catch {
      return entry.value as unknown as T;
    }
  }

  public async set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    const stringVal = typeof value === 'string' ? value : JSON.stringify(value);
    const ttl = ttlSeconds !== undefined ? ttlSeconds : config.redis.ttlSeconds;
    const expiresAt = ttl > 0 ? Date.now() + ttl * 1000 : null;

    this.memoryStore.set(key, { value: stringVal, expiresAt });
  }

  public async del(key: string): Promise<void> {
    this.memoryStore.delete(key);
  }

  public async increment(key: string, ttlSeconds = 60): Promise<number> {
    const current = await this.get<number>(key);
    const next = (current || 0) + 1;
    await this.set(key, next, ttlSeconds);
    return next;
  }

  public async flush(): Promise<void> {
    this.memoryStore.clear();
  }
}

export const redis = RedisCacheClient.getInstance();
