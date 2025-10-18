/**
 * Small helper to export portfolio CSV for CLI usage.
 *
 * Usage:
 * node scripts/export-csv.js --portfolioId pf1 > out.csv
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const argv = require('minimist')(process.argv.slice(2));

async function run() {
  const portfolioId = argv.portfolioId;
  if (!portfolioId) {
    console.error('Missing --portfolioId');
    process.exit(2);
  }
  const txs = await prisma.transaction.findMany({ where: { portfolioId }, orderBy: { date: 'asc' } });
  const headers = 'date,type,amount,currency,description\n';
  process.stdout.write(headers);
  for (const t of txs) {
    process.stdout.write(`${t.date.toISOString()},${t.type},${t.amount},${t.currency},"${(t.description || '').replace(/"/g, '""')}"\n`);
  }
  await prisma.$disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
