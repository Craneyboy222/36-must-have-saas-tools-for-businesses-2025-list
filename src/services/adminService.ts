import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Role } from '../models/Role';
import { logger } from '../utils/logger';

// Admin business logic with role-based access
export class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await User.findAll();
      res.status(200).json(users);
    } catch (error) {
      logger.error('Error fetching users:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async assignRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, roleId } = req.body;
      const user = await User.findByPk(userId);
      const role = await Role.findByPk(roleId);
      if (!user || !role) {
        return res.status(404).json({ message: 'User or Role not found' });
      }
      await user.setRole(role);
      res.status(200).json({ message: 'Role assigned successfully' });
    } catch (error) {
      logger.error('Error assigning role:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async removeUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params;
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      await user.destroy();
      res.status(200).json({ message: 'User removed successfully' });
    } catch (error) {
      logger.error('Error removing user:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}
