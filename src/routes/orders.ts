import express, { Request, Response, NextFunction } from 'express';
import { checkSchema, validationResult } from 'express-validator';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { OrderController } from '../controllers/OrderController';
import { logger } from '../utils/logger';

const router = express.Router();
const orderController = new OrderController();

// Validation schema
const orderValidationSchema = checkSchema({
  orderId: {
    in: ['params', 'body'],
    isInt: true,
    toInt: true,
    errorMessage: 'Order ID must be an integer',
  },
  userId: {
    in: ['body'],
    isInt: true,
    toInt: true,
    errorMessage: 'User ID must be an integer',
  },
  productIds: {
    in: ['body'],
    isArray: true,
    errorMessage: 'Product IDs must be an array of integers',
    custom: {
      options: (value) => value.every((id: number) => Number.isInteger(id)),
      errorMessage: 'Each Product ID must be an integer',
    },
  },
  totalAmount: {
    in: ['body'],
    isFloat: true,
    toFloat: true,
    errorMessage: 'Total amount must be a float',
  },
});

// Error handling middleware
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation failed', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/orders - Retrieves a list of orders
router.get('/', authenticateToken, authorizeRole(['admin', 'user']), async (req: Request, res: Response) => {
  try {
    const orders = await orderController.getOrders();
    res.json(orders);
  } catch (error) {
    logger.error('Failed to retrieve orders', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/orders - Creates a new order
router.post('/', authenticateToken, authorizeRole(['user']), orderValidationSchema, handleErrors, async (req: Request, res: Response) => {
  try {
    const newOrder = await orderController.createOrder(req.body);
    res.status(201).json(newOrder);
  } catch (error) {
    logger.error('Failed to create order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/orders/:orderId - Retrieves details of a specific order
router.get('/:orderId', authenticateToken, authorizeRole(['admin', 'user']), orderValidationSchema, handleErrors, async (req: Request, res: Response) => {
  try {
    const order = await orderController.getOrderById(req.params.orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    logger.error('Failed to retrieve order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT /api/orders/:orderId - Updates a specific order
router.put('/:orderId', authenticateToken, authorizeRole(['admin']), orderValidationSchema, handleErrors, async (req: Request, res: Response) => {
  try {
    const updatedOrder = await orderController.updateOrder(req.params.orderId, req.body);
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    logger.error('Failed to update order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /api/orders/:orderId - Deletes a specific order
router.delete('/:orderId', authenticateToken, authorizeRole(['admin']), orderValidationSchema, handleErrors, async (req: Request, res: Response) => {
  try {
    const success = await orderController.deleteOrder(req.params.orderId);
    if (!success) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(204).send();
  } catch (error) {
    logger.error('Failed to delete order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
