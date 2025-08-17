import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { logger } from '../middleware/logger';
import { Product } from '../models/Product';

const router = express.Router();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/products - Retrieves a list of products
router.get('/', authenticate, authorize('read:products'), async (req: Request, res: Response) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    logger.error('Error fetching products', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/products - Creates a new product
router.post('/', 
  authenticate, 
  authorize('create:products'), 
  body('name').isString().notEmpty(), 
  body('description').isString(), 
  handleErrors, 
  async (req: Request, res: Response) => {
    try {
      const { name, description } = req.body;
      const product = await Product.create({ name, description });
      res.status(201).json(product);
    } catch (error) {
      logger.error('Error creating product', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// GET /api/products/:id - Retrieves details of a specific product
router.get('/:id', 
  authenticate, 
  authorize('read:products'), 
  param('id').isInt(), 
  handleErrors, 
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      logger.error('Error fetching product', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// PUT /api/products/:id - Updates a specific product
router.put('/:id', 
  authenticate, 
  authorize('update:products'), 
  param('id').isInt(), 
  body('name').optional().isString(), 
  body('description').optional().isString(), 
  handleErrors, 
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { name, description } = req.body;
      const product = await Product.findByPk(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      if (name) product.name = name;
      if (description) product.description = description;
      await product.save();
      res.json(product);
    } catch (error) {
      logger.error('Error updating product', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// DELETE /api/products/:id - Deletes a specific product
router.delete('/:id', 
  authenticate, 
  authorize('delete:products'), 
  param('id').isInt(), 
  handleErrors, 
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      await product.destroy();
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting product', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
