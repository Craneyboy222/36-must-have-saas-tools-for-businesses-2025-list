import { Pool, QueryResult } from 'pg';
import { IAuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<IAuditLog> {
  constructor(pool: Pool) {
    super(pool, 'AuditLogs');
  }

  public async logAction(action: IAuditLog): Promise<void> {
    try {
      await this.pool.query(
        `INSERT INTO AuditLogs (Action, UserID, Timestamp) VALUES ($1, $2, $3)`,
        [action.action, action.userId, action.timestamp]
      );
    } catch (error) {
      this.handleError(error);
    }
  }

  public async getLogsByUser(userId: number): Promise<IAuditLog[]> {
    try {
      const result: QueryResult<IAuditLog> = await this.pool.query(
        `SELECT * FROM AuditLogs WHERE UserID = $1 ORDER BY Timestamp DESC`,
        [userId]
      );
      return result.rows;
    } catch (error) {
      this.handleError(error);
    }
  }
}