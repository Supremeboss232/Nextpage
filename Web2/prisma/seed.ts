import { PrismaClient, UserRole } from '@prisma/client';
import Stripe from 'stripe';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  const adminEmail = 'admin@example.com';
  let admin = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!admin) {
    admin = await prisma.user.create({
      data: {
        email: adminEmail,
        name: 'Admin User',
        role: UserRole.ADMIN,
        onboardingState: { step: 'complete' }
      }
    });
    console.log('Created admin', admin.email);
  } else {
    console.log('Admin already exists');
  }

  // create sample portfolios
  const portfolios = await prisma.portfolio.findMany({ where: { userId: admin.id } });
  if (portfolios.length === 0) {
    await prisma.portfolio.createMany({
      data: [
        {
          id: 'pf1',
          userId: admin.id,
          name: 'Retirement Growth',
          assets: JSON.stringify([
            { ticker: 'VTI', quantity: 50, costBasis: 150.0, currency: 'USD' },
            { ticker: 'BND', quantity: 100, costBasis: 85.0, currency: 'USD' }
          ])
        },
        {
          id: 'pf2',
          userId: admin.id,
          name: 'Tech Tilt',
          assets: JSON.stringify([{ ticker: 'AAPL', quantity: 10, costBasis: 140.0, currency: 'USD' }])
        }
      ]
    });
    console.log('Sample portfolios created');
  }

  // create sample blog posts
  const count = await prisma.blogPost.count();
  if (count === 0) {
    const posts = [];
    for (let i = 1; i <= 5; i += 1) {
      posts.push({
        slug: `sample-post-${i}`,
        title: `Sample Post ${i}`,
        excerpt: `This is a sample post number ${i}.`,
        content: `Long form content for sample post ${i}.`,
        author: 'Admin',
        publishedAt: new Date(),
        tags: ['sample', 'intro']
      });
    }
    await prisma.blogPost.createMany({ data: posts });
    console.log('Sample blog posts created');
  }

  // Optional: create stripe test customer
  if (process.env.STRIPE_SECRET_KEY) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2022-11-15' });
    try {
      const customers = await stripe.customers.list({ email: admin.email, limit: 1 });
      if (customers.data.length === 0) {
        const c = await stripe.customers.create({ email: admin.email, name: admin.name || undefined });
        await prisma.user.update({ where: { id: admin.id }, data: { stripeCustomerId: c.id } });
        console.log('Stripe test customer created', c.id);
      } else {
        console.log('Stripe customer exists');
      }
    } catch (err) {
      console.warn('Stripe not configured or error creating customer:', (err as Error).message);
    }
  }

  // Optionally execute SQL sample dump if exists
  const sampleSqlPath = path.join(process.cwd(), 'db', 'sample-dump.sql');
  if (fs.existsSync(sampleSqlPath)) {
    const sql = fs.readFileSync(sampleSqlPath, 'utf8');
    if (sql.trim()) {
      try {
        // prisma.$executeRawUnsafe is required for raw multi-statement SQL; be cautious
        // Here we skip executing huge sample dumps by default for safety
        console.log('Sample SQL found but execution skipped for safety in this environment.');
      } catch (e) {
        console.warn('Failed to execute sample SQL:', (e as Error).message);
      }
    }
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
