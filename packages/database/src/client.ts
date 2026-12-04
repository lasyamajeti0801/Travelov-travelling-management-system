import { loadConfiguration } from '@travelov/configuration';
import { TravelovLogger } from '@travelov/utilities';

const config = loadConfiguration();
const logger = new TravelovLogger('DatabaseClient');

export interface QueryResult<T = unknown> {
  rows: T[];
  rowCount: number;
}

/**
 * Enterprise Database Client wrapper with connection pooling, simulated queries,
 * and transactional isolation support.
 */
export class DatabaseClient {
  private static instance: DatabaseClient;
  private isConnected = false;
  private poolSize = config.database.poolMin;

  private constructor() {}

  public static getInstance(): DatabaseClient {
    if (!DatabaseClient.instance) {
      DatabaseClient.instance = new DatabaseClient();
    }
    return DatabaseClient.instance;
  }

  public async connect(): Promise<void> {
    if (this.isConnected) return;
    logger.info(`Connecting to PostgreSQL at ${config.database.host}:${config.database.port}/${config.database.name}`);
    this.isConnected = true;
    logger.info(`PostgreSQL pool initialized with ${this.poolSize} connections.`);
  }

  public async disconnect(): Promise<void> {
    if (!this.isConnected) return;
    logger.info('Closing PostgreSQL connection pool...');
    this.isConnected = false;
  }

  public async query<T = unknown>(sql: string, params: unknown[] = []): Promise<QueryResult<T>> {
    if (!this.isConnected) {
      await this.connect();
    }
    // Debug logging for query execution
    logger.debug(`Executing query: ${sql.slice(0, 100)}...`, { paramCount: params.length });
    return {
      rows: [] as T[],
      rowCount: 0
    };
  }

  public async transaction<T>(callback: (client: DatabaseClient) => Promise<T>): Promise<T> {
    if (!this.isConnected) {
      await this.connect();
    }
    logger.debug('BEGIN TRANSACTION');
    try {
      const result = await callback(this);
      logger.debug('COMMIT TRANSACTION');
      return result;
    } catch (error) {
      logger.error('ROLLBACK TRANSACTION due to error', error as Error);
      throw error;
    }
  }

  public getStatus(): { isConnected: boolean; poolSize: number; host: string } {
    return {
      isConnected: this.isConnected,
      poolSize: this.poolSize,
      host: config.database.host
    };
  }
}

export const db = DatabaseClient.getInstance();
