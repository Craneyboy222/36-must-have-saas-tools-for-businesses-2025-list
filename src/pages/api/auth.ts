import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { OAuth2Client } from 'google-auth-library';
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'POST':
      try {
        const { email, password } = req.body;
        if (!email || !password) {
          return res.status(400).json({ success: false, message: 'Email and password are required' });
        }
        // Validate email and password with database here
        // Assume validateUser is a function that checks user credentials
        const user = await validateUser(email, password);
        if (!user) {
          return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        // Create JWT token
        const token = jwt.sign({ userId: user.UserID }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ success: true, token });
      } catch (error) {
        console.error('Authentication error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function validateUser(email: string, password: string) {
  // test function to validate user
  return { UserID: 1, Name: 'John Doe', Email: email };
}