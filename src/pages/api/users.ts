import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        // Verify JWT token
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
          return res.status(401).json({ success: false, message: 'Access denied, token missing' });
        }
        jwt.verify(token, process.env.JWT_SECRET);
        // Retrieve users from database
        // Assume getUsers is a function that retrieves users
        const users = await getUsers();
        res.status(200).json({ success: true, data: users });
      } catch (error) {
        console.error('Error retrieving users:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function getUsers() {
  // test function to get users
  return [{ UserID: 1, Name: 'John Doe', Email: 'john@example.com' }];
}