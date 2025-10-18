# InterestYield — Interest & Yield Calculators and Simulations

A Next.js full-stack application focused on providing deep, practical tools for understanding interest, yield, and portfolio projections. Includes calculators (simple & compound), Monte Carlo simulator API, CSV exports, contact forms, Stripe webhook handling, Prisma + Postgres schema, and Redis integration.

Note: This repository is a trimmed, runnable version of a much larger blueprint. It contains the core features and is ready to run locally.

## Features

- Landing page with extensive Interest & Yield educational content.
- Simple and Compound interest calculators (client-side).
- Monte Carlo simulator endpoint (/api/simulate) for Monte Carlo runs.
- CSV export for portfolios (/api/export/portfolio-csv).
- Contact form endpoint with rate limiting and SendGrid integration.
- Prisma schema and seed script for Postgres.
- Redis helper and rate-limiting demonstration.
- Stripe webhook receiver (basic).
- Tailwind CSS styling and theme context.
- Docker and docker-compose for local development.
- Kubernetes manifests and other ops artifacts.

## Prerequisites

- Node.js v18+
- npm (or yarn)
- Docker & Docker Compose (optional but recommended for Postgres + Redis)
- PostgreSQL (if not using docker-compose)
- Redis (if not using docker-compose)

## Quickstart (Local with Docker)

1. Copy environment variables:
   cp .env.example .env
   Edit `.env` and fill in required secrets (at minimum DATABASE_URL, NEXTAUTH_SECRET).

2. Start Postgres and Redis via Docker Compose:
   docker-compose up -d

3. Install dependencies:
   npm install

4. Generate Prisma client and run migrations (development):
   npx prisma generate
   npx prisma migrate dev --name init

5. Seed the database:
   npm run seed

6. Run the development server:
   npm run dev

7. Open http://localhost:3000

## Running without Docker

- Ensure PostgreSQL is running and reachable via DATABASE_URL in your .env.
- Ensure Redis is running and reachable via REDIS_URL.
- Then follow steps 3-6 above.

## Environment Variables

Use `.env.example` as a template. Key variables:

- DATABASE_URL: PostgreSQL connection string
- NEXTAUTH_SECRET: NextAuth secret key
- STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET: Stripe keys
- SENDGRID_API_KEY: SendGrid API key (for emails)
- MAILCHIMP_API_KEY / MAILCHIMP_LIST_ID: Mailchimp settings
- REDIS_URL: Redis URL
- GA4_MEASUREMENT_ID / NEXT_PUBLIC_GA4_ID: Google Analytics

## Notable Scripts

- npm run dev — Run Next.js in development
- npm run build — Build for production
- npm start — Start built app
- npm run seed — Seed database
- npm run export-csv -- --portfolioId=pf1 — Export CSV for a portfolio

## API Endpoints

- GET /api/health — Health check
- POST /api/simulate — Run Monte Carlo simulation
- GET /api/export/portfolio-csv?portfolioId= — Export portfolio transactions as CSV
- POST /api/contact — Submit contact form
- POST /api/stripe/webhook — Stripe webhook handler

## Deployment

Vercel is recommended for server-side rendering and static hosting. For full server functionality (webhooks, background workers), use Docker or Kubernetes. See docs/deployment/* for detailed instructions.

## Troubleshooting

- "Database connection failed" — verify DATABASE_URL and that Postgres is running.
- "Redis connection failed" — verify REDIS_URL and that Redis is running.
- Stripe webhooks fail signature verification — ensure STRIPE_WEBHOOK_SECRET matches the webhook signing secret.
- SendGrid errors — ensure SENDGRID_API_KEY is set.

## Project Structure

- pages/ — Next.js pages and API routes
- src/components/ — React components (calculators, simulator, layout)
- src/lib/ — Server-side helpers (prisma, mail, stripe, redis, analytics)
- prisma/ — Prisma schema and seed
- public/ — Static assets, manifests, robots
- scripts/ — Utility scripts (export-csv)
- docker-compose.yml — Local dev stack (Postgres + Redis)
- Dockerfile — Production container build

## Tests

- Unit tests via Jest (npm run test:unit)
- E2E via Cypress (npm run test:e2e)

## Security

- Keep secrets out of source control. Use environment variables or secret management.
- Rotate NEXTAUTH_SECRET and STRIPE_WEBHOOK_SECRET periodically.
- Sentry integration available — configure SENTRY_DSN.

## Contributing

Please read CONTRIBUTING.md for contribution guidelines.

## License

MIT License

