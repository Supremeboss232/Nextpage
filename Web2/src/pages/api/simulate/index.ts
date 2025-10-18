import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';

/**
 * Lightweight Monte Carlo simulator for demonstration.
 * Accepts:
 * {
 *  principal: number,
 *  contributions: {amount:number, frequency: 'monthly'|'yearly'|'one-time'},
 *  years: number,
 *  sims: number
 * }
 *
 * Returns summary percentiles and a small sample series.
 */

function validateBody(body: any) {
  if (!body) return 'Missing body';
  if (typeof body.principal !== 'number' || body.principal < 0) return 'Invalid principal';
  if (typeof body.years !== 'number' || body.years <= 0) return 'Invalid years';
  if (typeof body.sims !== 'number' || body.sims <= 0 || body.sims > 200000) return 'Invalid sims';
  return null;
}

function randNormal(mean = 0, sd = 1) {
  // Box-Muller transform
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  const num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return num * sd + mean;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const body = req.body;
    const err = validateBody(body);
    if (err) return res.status(400).json({ error: err });

    const { principal, contributions = { amount: 0, frequency: 'one-time' }, years, sims } = body;
    const annualReturnMean = 0.06;
    const annualReturnStd = 0.12;

    const results: number[] = [];
    for (let i = 0; i < sims; i += 1) {
      let value = principal;
      for (let y = 0; y < years; y += 1) {
        // annual return sampled
        const ret = Math.exp(randNormal(Math.log(1 + annualReturnMean), annualReturnStd)) - 1;
        // apply contributions
        if (contributions && contributions.amount) {
          const contributionThisYear = contributions.frequency === 'monthly' ? contributions.amount * 12 : contributions.amount;
          value += contributionThisYear;
        }
        value = value * (1 + ret);
      }
      results.push(value);
    }

    results.sort((a, b) => a - b);
    const p10 = results[Math.max(0, Math.floor(0.1 * results.length) - 1)];
    const p50 = results[Math.floor(0.5 * results.length)];
    const p90 = results[Math.floor(0.9 * results.length)];
    const mean = results.reduce((s, v) => s + v, 0) / results.length;
    const median = p50;

    // small sample series
    const sampleSeries = results.slice(0, Math.min(10, results.length));

    const id = crypto.randomUUID();

    return res.status(200).json({
      status: 'complete',
      id,
      summary: { p10, p50, p90, mean, median },
      sample: sampleSeries.length ? sampleSeries : results.slice(0, 10)
    });
  } catch (e) {
    return res.status(500).json({ error: (e as Error).message });
  }
}
