import { Pool, QueryResult } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  protected table: string;

  constructor(pool: Pool, table: string) {
    this.pool = pool;
    this.table = table;
  }

  protected async handleError(error: any): Promise<void> {
    console.error('Database error:', error);
    throw new Error('Database operation failed');
  }

  public async getAll(): Promise<T[]> {
    try {
      const result: QueryResult<T> = await this.pool.query(`SELECT * FROM ${this.table}`);
      return result.rows;
    } catch (error) {
      this.handleError(error);
    }
  }

  public async getById(id: number): Promise<T | null> {
    try {
      const result: QueryResult<T> = await this.pool.query(`SELECT * FROM ${this.table} WHERE id = $1`, [id]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
    }
  }

  public async deleteById(id: number): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.table} WHERE id = $1`, [id]);
    } catch (error) {
      this.handleError(error);
    }
  }
}