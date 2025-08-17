import { Request, Response, NextFunction } from 'express';
import { Category } from '../models/Category';
import logger from '../utils/logger';

export class CategoryService {
  async createCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const newCategory = await Category.create(req.body);
      res.status(201).json(newCategory);
    } catch (error) {
      logger.error('Error creating category:', error);
      next(error);
    }
  }

  // Additional category-related methods...
}
