# InterestYield — Interest & Yield Platform

A full-stack Next.js TypeScript application focused on interest, yield, compounding calculators, portfolio simulations, and export/reporting. This repository is a functional starter implementation including core pages, API endpoints, Prisma schema, Docker and Kubernetes manifests, and extensive SEO-quality content for the Interest & Yield landing pages.

> Note: This project contains a very large "Interest & Yield" educational section in the landing page to maximize informational content for SEO and user education.

Features
- Next.js + TypeScript frontend with Tailwind CSS
- Server-side API routes for health, analytics, simulations, and CSV/PDF exports
- Prisma ORM with PostgreSQL schema and seed script
- Redis client for caching and rate limiting
- Basic GA4 initialization and tracking helper
- Sample calculators (Simple & Compound interest) on the landing page
- Docker & docker-compose for local development
- Kubernetes manifests for production deployment
- Sane defaults and environment variable configuration (.env.example)
- Logger (winston) and production-ready patterns

Prerequisites
- Node.js 18.x or newer
- npm >= 8
- Docker & docker-compose (for local dev with DB/Redis)
- PostgreSQL (if not using docker-compose)
- Redis (if not using docker-compose)

Installation (Local, quick)
1. Clone the repo:
   git clone https://github.com/yourorg/interest-yield-platform.git
   cd interest-yield-platform

2. Copy env template:
   cp .env.example .env
   Edit .env with your values (DATABASE_URL, NEXTAUTH_SECRET, etc.)

3. Start DB & Redis via docker-compose (recommended)
   docker-compose up -d

4. Install dependencies:
   npm ci

5. Generate Prisma client & run migrations:
   npx prisma generate
   # For dev, run:
   npx prisma migrate dev --name init

6. Seed the database:
   npm run seed

7. Run the dev server:
   npm run dev
   Visit http://localhost:3000

Configuration / Environment Variables
See .env.example. Common values:
- DATABASE_URL: PostgreSQL connection string
- NEXTAUTH_SECRET, NEXTAUTH_URL: NextAuth settings
- STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET: Stripe keys
- SENDGRID_API_KEY: SendGrid key for transactional emails
- MAILCHIMP_API_KEY and MAILCHIMP_LIST_ID: Newsletter integration
- REDIS_URL: Redis connection string
- NEXT_PUBLIC_GA4_ID: Google Analytics 4 measurement ID

How to run (Production)
Build and start:
npm run build
npm start

Or using Docker:
docker build -t interest-yield-platform .
docker run -e DATABASE_URL="postgresql://..." -p 3000:3000 interest-yield-platform

Usage Examples
- Visit the home page for calculators and a large educational section on interest & yield.
- Health check: GET /api/health
- Analytics tracking endpoint: front-end uses src/lib/analytics to initialize GA4.
- Seed the DB: npm run seed

Troubleshooting
- DB connection issues: ensure DATABASE_URL is correct and Postgres is accepting connections.
- Redis errors: verify REDIS_URL and that Redis is running.
- Prisma issues: run npx prisma generate and check prisma/schema.prisma for syntax.
- Port conflicts: Next.js defaults to 3000. Override via -p flag or set PORT env var.

Project Structure (subset)
- pages/ - Next.js pages and API routes
  - pages/index.tsx - Landing page with interest content and calculators
  - pages/api/health.ts - Health check
  - pages/_app.tsx, pages/_document.tsx - App entry and document
- prisma/
  - schema.prisma - DB schema
  - seed.ts - Seeding script
- src/
  - lib/ - helpers (prisma, analytics, redis, logger)
  - context/ThemeContext.tsx - Theme provider
  - styles/globals.css - Tailwind globals
- docker-compose.yml - Local dev stack (Postgres, Redis)
- Dockerfile - Production image
- k8s/ - Kubernetes manifests

Testing
- Unit tests: npm run test:unit (Jest)
- E2E tests: npm run test:e2e (Cypress) — requires app running and configured test environment
- Lint: npm run lint
- Typecheck: npm run typecheck

CI / CD
- Provided package.json scripts for linting, testing, and building.
- Add your CI provider integration (GitHub Actions, GitLab CI, etc.) using the scripts above.

Extending the project
This repo is scaffolded to expand easily:
- Add NextAuth providers and account management using src/lib/prisma and next-auth.
- Implement deeper simulation endpoints in pages/api/simulate, using Redis/Bull for job queues.
- Integrate Stripe webhooks in pages/api/stripe/webhook to manage subscriptions.
- Expand blog and CMS features using Prisma or Sanity.

Security
- Keep secrets out of version control. Use environment variables or your platform's secret management.
- Validate and sanitize all input on API endpoints.
- Use HTTPS in production and verify Stripe webhook signatures.

Support & Contribution
- See CONTRIBUTING.md for contribution guidelines.
- For security disclosures, see SECURITY.md.

License
MIT License. See LICENSE file.

Thank you for using InterestYield. If you'd like more features (full simulation endpoints, worker queue, Stripe integration, or full-admin UI), ask and we'll expand further in stages.
