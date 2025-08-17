import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { DatabaseClient } from '../utils/databaseClient';
import { logger } from '../utils/logger';
import { validateOrderRequest, Order } from '../validators/orderValidator';

// Initialize the database client
const dbClient = new DatabaseClient();

// Order service class
class OrderService {
  // Method to create a new order
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderData: Order = req.body;

      // Validate request body
      const validationErrors = validateOrderRequest(orderData);
      if (validationErrors.length > 0) {
        return res.status(400).json({ errors: validationErrors });
      }

      const orderId = uuidv4();
      const { userId, items, totalAmount } = orderData;

      // Insert order into the database
      const query = 'INSERT INTO Orders (OrderID, UserID, Items, TotalAmount, Status) VALUES ($1, $2, $3, $4, $5)';
      await dbClient.query(query, [orderId, userId, JSON.stringify(items), totalAmount, 'Pending']);

      logger.info(`Order ${orderId} created successfully.`);
      return res.status(201).json({ orderId, message: 'Order created successfully.' });
    } catch (error) {
      logger.error('Error creating order:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Method to retrieve an order by ID
  async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      // Validate order ID format
      if (!uuidv4(id)) {
        return res.status(400).json({ error: 'Invalid order ID format.' });
      }

      // Fetch order from the database
      const result = await dbClient.query('SELECT * FROM Orders WHERE OrderID = $1', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Order not found.' });
      }

      logger.info(`Order ${id} retrieved successfully.`);
      return res.status(200).json(result.rows[0]);
    } catch (error) {
      logger.error('Error retrieving order:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Method to update an order status
  async updateOrderStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      // Validate order ID format and status
      if (!uuidv4(id) || !['Pending', 'Shipped', 'Delivered', 'Cancelled'].includes(status)) {
        return res.status(400).json({ error: 'Invalid request data.' });
      }

      // Update order status in the database
      const query = 'UPDATE Orders SET Status = $1 WHERE OrderID = $2';
      const result = await dbClient.query(query, [status, id]);

      if (result.rowCount === 0) {
        return res.status(404).json({ error: 'Order not found.' });
      }

      logger.info(`Order ${id} status updated to ${status}.`);
      return res.status(200).json({ message: 'Order status updated successfully.' });
    } catch (error) {
      logger.error('Error updating order status:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Method to delete an order
  async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      // Validate order ID format
      if (!uuidv4(id)) {
        return res.status(400).json({ error: 'Invalid order ID format.' });
      }

      // Delete order from the database
      const result = await dbClient.query('DELETE FROM Orders WHERE OrderID = $1', [id]);
      if (result.rowCount === 0) {
        return res.status(404).json({ error: 'Order not found.' });
      }

      logger.info(`Order ${id} deleted successfully.`);
      return res.status(200).json({ message: 'Order deleted successfully.' });
    } catch (error) {
      logger.error('Error deleting order:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export default new OrderService();