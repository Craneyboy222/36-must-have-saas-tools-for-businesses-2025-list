import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        // Retrieve categories from database
        // Assume getCategories is a function that retrieves categories
        const categories = await getCategories();
        res.status(200).json({ success: true, data: categories });
      } catch (error) {
        console.error('Error retrieving categories:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function getCategories() {
  // test function to get categories
  return [{ CategoryID: 1, CategoryName: 'Category A' }];
}