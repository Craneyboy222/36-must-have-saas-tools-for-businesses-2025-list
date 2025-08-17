import { Pool, QueryResult } from 'pg';
import { IUser } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<IUser> {
  constructor(pool: Pool) {
    super(pool, 'Users');
  }

  public async findByEmail(email: string): Promise<IUser | null> {
    try {
      const result: QueryResult<IUser> = await this.pool.query(
        `SELECT * FROM Users WHERE Email = $1`,
        [email]
      );
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
    }
  }

  public async createUser(user: IUser): Promise<void> {
    try {
      await this.pool.query(
        `INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3)`,
        [user.name, user.email, user.passwordHash]
      );
    } catch (error) {
      this.handleError(error);
    }
  }
}