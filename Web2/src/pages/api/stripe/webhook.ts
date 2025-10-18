import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyWebhookSignature } from '@/lib/stripe';
import prisma from '@/lib/prisma';

export const config = {
  api: {
    bodyParser: false
  }
};

import { buffer } from 'micro';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') return res.status(405).end('Method Not Allowed');
    const raw = await buffer(req);
    const sig = req.headers['stripe-signature'] as string | undefined;
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!sig || !secret) {
      return res.status(400).send('Webhook signature or secret missing');
    }
    let event;
    try {
      event = verifyWebhookSignature(raw, sig, secret);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Stripe webhook verification failed', (err as Error).message);
      return res.status(400).send(`Webhook Error: ${(err as Error).message}`);
    }

    // Persist webhook log
    await prisma.webhookLog.create({
      data: {
        provider: 'stripe',
        payload: event,
        statusCode: 200
      }
    });

    // Basic handling
    if (event.type === 'checkout.session.completed') {
      // Implement minimal logic: mark subscription if present
      // (Production: attach to user via metadata)
    }

    res.json({ received: true });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('stripe webhook error', (e as Error).message);
    res.status(500).send('Server error');
  }
}
