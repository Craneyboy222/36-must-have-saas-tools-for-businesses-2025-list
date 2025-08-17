import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

export class UserController {
  public async getUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await User.findAll();
      res.status(200).json(users);
    } catch (error) {
      logger.error('Error fetching users', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.params.id;
      const user = await User.findByPk(userId);
      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }
      res.status(200).json(user);
    } catch (error) {
      logger.error('Error fetching user by ID', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }
    try {
      const { name, email, password } = req.body;
      const newUser = await User.create({ name, email, password });
      res.status(201).json(newUser);
    } catch (error) {
      logger.error('Error creating user', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }
    try {
      const userId = req.params.id;
      const { name, email } = req.body;
      const user = await User.findByPk(userId);
      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }
      await user.update({ name, email });
      res.status(200).json(user);
    } catch (error) {
      logger.error('Error updating user', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.params.id;
      const user = await User.findByPk(userId);
      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }
      await user.destroy();
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting user', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}
