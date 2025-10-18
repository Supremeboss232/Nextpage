import Stripe from 'stripe';

const stripeKey = process.env.STRIPE_SECRET_KEY || '';
export const stripe = new Stripe(stripeKey, { apiVersion: '2022-11-15' });

export async function createCustomer(email: string, metadata?: Record<string, string>) {
  if (!stripeKey) throw new Error('Stripe not configured');
  const customer = await stripe.customers.create({ email, metadata });
  return customer;
}

export async function createCheckoutSession(opts: {
  priceId: string;
  customerId?: string;
  successUrl: string;
  cancelUrl: string;
}) {
  if (!stripeKey) throw new Error('Stripe not configured');
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: opts.priceId, quantity: 1 }],
    success_url: opts.successUrl,
    cancel_url: opts.cancelUrl,
    customer: opts.customerId
  });
  return session;
}

export function verifyWebhookSignature(rawBody: Buffer, signature: string, secret?: string) {
  if (!secret) throw new Error('Webhook secret not configured');
  return stripe.webhooks.constructEvent(rawBody, signature, secret);
}
