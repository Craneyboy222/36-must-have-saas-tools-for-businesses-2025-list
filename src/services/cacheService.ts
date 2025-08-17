import Redis from 'ioredis';
import { logger } from '../utils/logger';

// Cache service with Redis integration
export class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis();
  }

  async set(key: string, value: string, ttl: number) {
    try {
      await this.redisClient.set(key, value, 'EX', ttl);
    } catch (error) {
      logger.error('Error setting cache:', error);
    }
  }

  async get(key: string) {
    try {
      return await this.redisClient.get(key);
    } catch (error) {
      logger.error('Error getting cache:', error);
      return null;
    }
  }

  async delete(key: string) {
    try {
      await this.redisClient.del(key);
    } catch (error) {
      logger.error('Error deleting cache:', error);
    }
  }
}
