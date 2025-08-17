import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { Pool } from 'pg';

// Initialize Express Router
const router = express.Router();

// Database connection setup
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432'),
});

// JWT secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Middleware for error handling
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
}

// Middleware for validating requests
function validateRequest(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

// Route to register a new user
router.post('/register', [
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
], validateRequest, async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    const query = 'INSERT INTO Users (UserID, Name, Email, PasswordHash) VALUES ($1, $2, $3, $4)';
    await pool.query(query, [userId, name, email, hashedPassword]);

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// Route to login a user
router.post('/login', [
  body('email').isEmail(),
  body('password').isString().notEmpty(),
], validateRequest, async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const query = 'SELECT * FROM Users WHERE Email = $1';
    const { rows } = await pool.query(query, [email]);
    const user = rows[0];

    if (!user || !(await bcrypt.compare(password, user.passwordhash))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user.userid }, JWT_SECRET, { expiresIn: '1h' });

    res.json({ token });
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// Route to get user profile
router.get('/profile', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'No token provided' });

    jwt.verify(token, JWT_SECRET, (err, user: any) => {
      if (err) return res.status(403).json({ error: 'Invalid token' });
      res.json({ userId: user.userId });
    });
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

export default router;