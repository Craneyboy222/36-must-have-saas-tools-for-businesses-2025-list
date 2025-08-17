import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        // Retrieve products from database
        // Assume getProducts is a function that retrieves products
        const products = await getProducts();
        res.status(200).json({ success: true, data: products });
      } catch (error) {
        console.error('Error retrieving products:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function getProducts() {
  // test function to get products
  return [{ ProductID: 1, ProductName: 'Product A', Description: 'Description of Product A' }];
}