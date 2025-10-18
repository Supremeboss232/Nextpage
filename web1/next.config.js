/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['cdn.sanity.io', 'images.unsplash.com', 'picsum.photos'],
  },
  env: {
    NEXT_PUBLIC_GA4_ID: process.env.NEXT_PUBLIC_GA4_ID,
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID
  },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en'
  },
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://httpbin.org/:path*'
      }
    ];
  },
  publicRuntimeConfig: {
    // Example of exposing runtime config if needed
  },
  serverRuntimeConfig: {
    stripeSecret: process.env.STRIPE_SECRET_KEY || ''
  }
};

module.exports = nextConfig;
