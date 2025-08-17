import Stripe from 'stripe';
import { logger } from '../utils/logger';

// Payment service with Stripe integration
export class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2020-08-27'
    });
  }

  async createCustomer(email: string) {
    try {
      const customer = await this.stripe.customers.create({ email });
      return customer;
    } catch (error) {
      logger.error('Error creating customer:', error);
      throw new Error('Payment service error');
    }
  }

  async createCharge(amount: number, currency: string, customerId: string) {
    try {
      const charge = await this.stripe.charges.create({
        amount,
        currency,
        customer: customerId
      });
      return charge;
    } catch (error) {
      logger.error('Error creating charge:', error);
      throw new Error('Payment service error');
    }
  }
}
