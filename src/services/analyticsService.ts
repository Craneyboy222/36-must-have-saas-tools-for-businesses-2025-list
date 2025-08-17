import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { Analytics } from '../models/Analytics';

// Analytics service with data tracking
export class AnalyticsService {
  async trackEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const { eventName, userId, metadata } = req.body;
      await Analytics.create({ eventName, userId, metadata });
      res.status(201).json({ message: 'Event tracked successfully' });
    } catch (error) {
      logger.error('Error tracking event:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getEventStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await Analytics.findAll();
      res.status(200).json(stats);
    } catch (error) {
      logger.error('Error fetching analytics:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}
