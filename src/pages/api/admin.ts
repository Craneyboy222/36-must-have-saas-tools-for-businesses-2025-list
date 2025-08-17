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
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Check if user is admin
        if (!decoded.isAdmin) {
          return res.status(403).json({ success: false, message: 'Access denied, admin only' });
        }
        // Retrieve admin data from database
        // Assume getAdminData is a function that retrieves admin data
        const adminData = await getAdminData();
        res.status(200).json({ success: true, data: adminData });
      } catch (error) {
        console.error('Error retrieving admin data:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function getAdminData() {
  // test function to get admin data
  return { totalUsers: 100, totalProjects: 50, totalTasks: 200 };
}