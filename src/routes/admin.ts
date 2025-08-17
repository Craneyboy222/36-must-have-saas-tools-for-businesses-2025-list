import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/authMiddleware';
import { createLogger } from '../utils/logger';
import { User, Project, Task } from '../models';

const router = express.Router();
const logger = createLogger('adminRoutes');

// Middleware for validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin Authentication Middleware
router.use(verifyAdminToken);

// Get all users
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    logger.error('Error fetching users', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create a new user
router.post('/users',
  [
    check('name').isString(),
    check('email').isEmail(),
    check('password').isLength({ min: 6 })
  ],
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body;
      const newUser = await User.create({ name, email, passwordHash: password });
      res.status(201).json(newUser);
    } catch (error) {
      logger.error('Error creating user', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Delete a user
router.delete('/users/:id', async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id, 10);
    await User.destroy({ where: { UserID: userId } });
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting user', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get all projects
router.get('/projects', async (req: Request, res: Response) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (error) {
    logger.error('Error fetching projects', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Archive a project
router.post('/projects/:id/archive', async (req: Request, res: Response) => {
  try {
    const projectId = parseInt(req.params.id, 10);
    await Project.update({ status: 'archived' }, { where: { ProjectID: projectId } });
    res.status(204).send();
  } catch (error) {
    logger.error('Error archiving project', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
