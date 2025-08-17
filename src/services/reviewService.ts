import { Request, Response, NextFunction } from 'express';
import { Review } from '../models/Review';
import logger from '../utils/logger';

export class ReviewService {
  async createReview(req: Request, res: Response, next: NextFunction) {
    try {
      const { productId, userId, rating, comment } = req.body;
      const newReview = await Review.create({ productId, userId, rating, comment });
      res.status(201).json(newReview);
    } catch (error) {
      logger.error('Error creating review:', error);
      next(error);
    }
  }

  // Additional review-related methods...
}
