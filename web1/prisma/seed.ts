import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminEmail = 'admin@example.com';
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: 'Admin User',
        role: 'ADMIN'
      }
    });
    console.log('Created admin user:', adminEmail);
  } else {
    console.log('Admin user exists.');
  }

  // Create sample user
  const userEmail = 'user@example.com';
  const existing = await prisma.user.findUnique({ where: { email: userEmail } });
  const user =
    existing ||
    (await prisma.user.create({
      data: {
        email: userEmail,
        name: 'Sample User',
        role: 'USER'
      }
    }));

  // Create sample portfolios for user
  const portfolios = await prisma.portfolio.findMany({ where: { userId: user.id } });
  if (portfolios.length === 0) {
    await prisma.portfolio.createMany({
      data: [
        {
          id: 'pf1',
          userId: user.id,
          name: 'Retirement Portfolio',
          assets: JSON.stringify([
            { ticker: 'AAPL', quantity: 20, costBasis: 120.5, currency: 'USD' },
            { ticker: 'VTI', quantity: 50, costBasis: 200.0, currency: 'USD' }
          ])
        },
        {
          id: 'pf2',
          userId: user.id,
          name: 'Tech Growth',
          assets: JSON.stringify([{ ticker: 'GOOG', quantity: 5, costBasis: 1500, currency: 'USD' }])
        }
      ]
    });
    console.log('Created sample portfolios.');
  } else {
    console.log('Sample portfolios already exist.');
  }

  // Create sample blog posts
  const posts = await prisma.blogPost.findMany();
  if (posts.length === 0) {
    const samplePosts = Array.from({ length: 5 }).map((_, i) => ({
      slug: `sample-post-${i + 1}`,
      title: `Sample Post ${i + 1}`,
      excerpt: `This is a sample excerpt for post ${i + 1}`,
      content: `# Sample Post ${i + 1}\n\nThis is sample content for post ${i + 1}.`,
      author: 'Admin',
      publishedAt: new Date(),
      coverImage: '',
      tags: ['sample', 'seed']
    }));
    for (const p of samplePosts) {
      await prisma.blogPost.create({ data: p });
    }
    console.log('Seeded blog posts.');
  } else {
    console.log('Blog posts already seeded.');
  }

  // Optionally, execute extra SQL if provided
  const sqlPath = path.join(process.cwd(), 'db', 'sample-dump.sql');
  if (fs.existsSync(sqlPath)) {
    const sql = fs.readFileSync(sqlPath, 'utf-8');
    if (sql.trim()) {
      console.log('Executing sample SQL dump...');
      await prisma.$executeRawUnsafe(sql);
    }
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
