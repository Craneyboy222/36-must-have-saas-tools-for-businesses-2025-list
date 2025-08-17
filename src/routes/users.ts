import express from 'express';
import { body, param, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432'),
});

// Utility function to handle errors
const handleError = (res: Response, error: any) => {
  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
};

// POST /api/users/register - Register a new user
router.post(
  '/register',
  [
    body('name').isString().notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;

    try {
      const client = await pool.connect();
      const { rows } = await client.query('SELECT * FROM Users WHERE Email = $1', [email]);
      if (rows.length > 0) {
        return res.status(400).json({ error: 'Email already registered' });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await client.query(
        'INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3) RETURNING UserID',
        [name, email, hashedPassword]
      );
      client.release();
      return res.status(201).json({ userId: result.rows[0].userid });
    } catch (error) {
      return handleError(res, error);
    }
  }
);

// POST /api/users/login - Authenticate user and return token
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').exists(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const client = await pool.connect();
      const { rows } = await client.query('SELECT * FROM Users WHERE Email = $1', [email]);
      client.release();

      if (rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = rows[0];
      const isPasswordValid = await bcrypt.compare(password, user.passwordhash);

      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.userid }, process.env.JWT_SECRET as string, {
        expiresIn: '1h',
      });

      return res.json({ token });
    } catch (error) {
      return handleError(res, error);
    }
  }
);

// GET /api/users/me - Get current user details
router.get('/me', authenticateToken, async (req: Request, res: Response) => {
  try {
    const userId = req.user.userId;
    const client = await pool.connect();
    const { rows } = await client.query('SELECT UserID, Name, Email FROM Users WHERE UserID = $1', [userId]);
    client.release();

    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json(rows[0]);
  } catch (error) {
    return handleError(res, error);
  }
});

// DELETE /api/users/:id - Delete a user
router.delete(
  '/:id',
  [param('id').isInt()],
  authenticateToken,
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const userId = parseInt(req.params.id);

    try {
      const client = await pool.connect();
      await client.query('DELETE FROM Users WHERE UserID = $1', [userId]);
      client.release();
      return res.status(204).send();
    } catch (error) {
      return handleError(res, error);
    }
  }
);

export default router;
