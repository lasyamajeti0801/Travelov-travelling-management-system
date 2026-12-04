import { DatabaseClient, db } from '../client';
import { TravelovLogger } from '@travelov/utilities';

export abstract class BaseRepository<T extends { id: string }> {
  protected logger: TravelovLogger;

  constructor(
    protected readonly tableName: string,
    protected readonly client: DatabaseClient = db
  ) {
    this.logger = new TravelovLogger(`Repository:${tableName}`);
  }

  async findById(id: string): Promise<T | null> {
    const res = await this.client.query<T>(
      `SELECT * FROM ${this.tableName} WHERE id = $1 LIMIT 1`,
      [id]
    );
    return res.rows[0] || null;
  }

  async findAll(limit = 50, offset = 0): Promise<T[]> {
    const res = await this.client.query<T>(
      `SELECT * FROM ${this.tableName} ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return res.rows;
  }

  async deleteById(id: string): Promise<boolean> {
    const res = await this.client.query(
      `DELETE FROM ${this.tableName} WHERE id = $1`,
      [id]
    );
    return res.rowCount > 0;
  }

  async count(): Promise<number> {
    const res = await this.client.query<{ count: string }>(
      `SELECT COUNT(*) as count FROM ${this.tableName}`
    );
    return res.rows[0] ? parseInt(res.rows[0].count, 10) : 0;
  }
}
