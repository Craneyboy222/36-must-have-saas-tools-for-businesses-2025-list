import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-01'
});

export const createCustomer = async (email) => {
  return await stripe.customers.create({
    email
  });
};

export const createCharge = async (customerId, amount, currency = 'usd') => {
  return await stripe.charges.create({
    amount,
    currency,
    customer: customerId,
    description: 'Charge for enterprise app feature'
  });
};