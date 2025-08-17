import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { config } from 'dotenv';

config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const SECRET_KEY = process.env.JWT_SECRET_KEY || 'your-secret-key';
const TOKEN_EXPIRY = '1h';

interface User {
  UserID: number;
  Name: string;
  Email: string;
  PasswordHash: string;
}

export class AuthService {
  public static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        res.status(400).json({ message: 'Name, email, and password are required.' });
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3) RETURNING UserID, Name, Email',
        [name, email, hashedPassword]
      );

      const user: User = result.rows[0];

      const token = jwt.sign({ userId: user.UserID }, SECRET_KEY, { expiresIn: TOKEN_EXPIRY });

      res.status(201).json({ token });
    } catch (error) {
      console.error('Error during user registration:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ message: 'Email and password are required.' });
        return;
      }

      const result = await pool.query('SELECT * FROM Users WHERE Email = $1', [email]);

      if (result.rows.length === 0) {
        res.status(401).json({ message: 'Invalid email or password.' });
        return;
      }

      const user: User = result.rows[0];

      const isPasswordValid = await bcrypt.compare(password, user.PasswordHash);

      if (!isPasswordValid) {
        res.status(401).json({ message: 'Invalid email or password.' });
        return;
      }

      const token = jwt.sign({ userId: user.UserID }, SECRET_KEY, { expiresIn: TOKEN_EXPIRY });

      res.status(200).json({ token });
    } catch (error) {
      console.error('Error during user login:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public static authenticateToken(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      res.status(401).json({ message: 'Access token is missing or invalid.' });
      return;
    }

    jwt.verify(token, SECRET_KEY, (err: any, user: any) => {
      if (err) {
        res.status(403).json({ message: 'Token is not valid.' });
        return;
      }
      req.user = user;
      next();
    });
  }
}

// Example usage in an Express.js route
// app.post('/register', AuthService.register);
// app.post('/login', AuthService.login);
// app.get('/protected-route', AuthService.authenticateToken, (req, res) => res.send('Protected content'));