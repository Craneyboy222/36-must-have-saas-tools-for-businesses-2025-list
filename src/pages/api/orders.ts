import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        // Retrieve orders from database
        // Assume getOrders is a function that retrieves orders
        const orders = await getOrders();
        res.status(200).json({ success: true, data: orders });
      } catch (error) {
        console.error('Error retrieving orders:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function getOrders() {
  // test function to get orders
  return [{ OrderID: 1, ProductID: 1, Quantity: 2 }];
}