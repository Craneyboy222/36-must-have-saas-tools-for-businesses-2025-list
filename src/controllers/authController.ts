import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';
import { logger } from '../utils/logger';

export class AuthController {
  public async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });

      if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
        res.status(401).json({ message: 'Invalid email or password' });
        return;
      }

      const token = jwt.sign({ id: user.UserID }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error during login', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, email, password } = req.body;
      const hashedPassword = bcrypt.hashSync(password, 8);

      const newUser = await User.create({ name, email, passwordHash: hashedPassword });
      const token = jwt.sign({ id: newUser.UserID }, process.env.JWT_SECRET!, { expiresIn: '1h' });

      res.status(201).json({ token });
    } catch (error) {
      logger.error('Error during registration', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    // Invalidate the token (implementation depends on token storage strategy)
    res.status(200).json({ message: 'Logged out successfully' });
  }
}
