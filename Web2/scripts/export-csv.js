/**
 * Simple CSV export script invoked by npm run export-csv
 * Usage: node scripts/export-csv.js --portfolioId=pf1
 */
const { PrismaClient } = require('@prisma/client');
const stringify = require('csv-stringify/lib/sync');
const argv = require('minimist')(process.argv.slice(2));

async function main() {
  const prisma = new PrismaClient();
  const portfolioId = argv.portfolioId;
  if (!portfolioId) {
    console.error('portfolioId required: --portfolioId=ID');
    process.exit(2);
  }
  const portfolio = await prisma.portfolio.findUnique({ where: { id: portfolioId }, include: { transactions: true } });
  if (!portfolio) {
    console.error('Portfolio not found');
    process.exit(3);
  }
  const records = (portfolio.transactions || []).map(t => ({
    date: t.date.toISOString(),
    type: t.type,
    amount: t.amount,
    currency: t.currency,
    description: t.description || ''
  }));
  const csv = stringify(records, { header: true });
  console.log(csv);
  await prisma.$disconnect();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
