import { Pool, QueryResult } from 'pg';
import { INotification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<INotification> {
  constructor(pool: Pool) {
    super(pool, 'Notifications');
  }

  public async findNotificationsByUser(userId: number): Promise<INotification[]> {
    try {
      const result: QueryResult<INotification> = await this.pool.query(
        `SELECT * FROM Notifications WHERE UserID = $1`,
        [userId]
      );
      return result.rows;
    } catch (error) {
      this.handleError(error);
    }
  }

  public async createNotification(notification: INotification): Promise<void> {
    try {
      await this.pool.query(
        `INSERT INTO Notifications (UserID, Message, Date) VALUES ($1, $2, $3)`,
        [notification.userId, notification.message, notification.date]
      );
    } catch (error) {
      this.handleError(error);
    }
  }
}