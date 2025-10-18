/** @type {import('next').NextConfig} */
const prod = process.env.NODE_ENV === 'production';

module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['cdn.sanity.io', 'images.unsplash.com', 'picsum.photos']
  },
  env: {
    NEXT_PUBLIC_GA4_ID: process.env.NEXT_PUBLIC_GA4_ID || '',
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID || ''
  },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en'
  },
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://example-external-service.com/:path*'
      }
    ];
  },
  serverRuntimeConfig: {
    stripeSecret: process.env.STRIPE_SECRET_KEY || '',
    sentryDsn: process.env.SENTRY_DSN || ''
  }
};
