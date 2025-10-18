import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '@/lib/prisma';
import { stringify } from 'csv-stringify/sync';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { portfolioId } = req.query;
    if (!portfolioId || typeof portfolioId !== 'string') return res.status(400).json({ error: 'portfolioId required' });

    const portfolio = await prisma.portfolio.findUnique({ where: { id: portfolioId }, include: { transactions: true } });
    if (!portfolio) return res.status(404).json({ error: 'Portfolio not found' });

    const records = (portfolio.transactions || []).map((t) => ({
      date: t.date.toISOString(),
      type: t.type,
      amount: t.amount,
      currency: t.currency,
      description: t.description || ''
    }));

    const csv = stringify(records, { header: true });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="portfolio-${portfolioId}.csv"`);
    res.status(200).send(csv);
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
}
