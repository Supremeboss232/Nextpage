import type { NextApiRequest, NextApiResponse } from 'next';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { sendWelcomeEmail } from '@/lib/mail';
import redis from '@/lib/redis';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(1)
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.errors.map((e) => e.message).join(', ') });

    // simple rate-limiting per IP
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
    const key = `contact_rate_${ip}`;
    const attempts = (await redis.client.get(key)) || '0';
    const num = Number(attempts);
    if (num >= 5) return res.status(429).json({ error: 'Too many requests' });
    await redis.client.set(key, String(num + 1), 'EX', 60 * 60);

    const record = await prisma.contactRequest.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message
      }
    });

    // Notify support via email
    try {
      await sendWelcomeEmail(parsed.data.email, { name: parsed.data.name });
    } catch (e) {
      // non-fatal
      // eslint-disable-next-line no-console
      console.warn('Failed to send welcome email', (e as Error).message);
    }

    res.status(200).json({ success: true, ticketId: record.id });
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
}
