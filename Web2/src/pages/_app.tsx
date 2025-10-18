import React, { useEffect } from 'react';
import type { AppProps } from 'next/app';
import { SessionProvider } from 'next-auth/react';
import '@/styles/globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import Layout from '@/components/Layout';
import { analytics } from '@/lib/analytics';

export default function MyApp({ Component, pageProps }: AppProps & { pageProps: { session?: unknown } }) {
  const ga = process.env.NEXT_PUBLIC_GA4_ID || process.env.GA4_MEASUREMENT_ID;
  useEffect(() => {
    analytics.init(ga);
  }, [ga]);

  return (
    <SessionProvider session={(pageProps && pageProps.session) || null}>
      <ThemeProvider defaultTheme="light">
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </SessionProvider>
  );
}
