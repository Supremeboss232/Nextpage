import React, { useEffect } from 'react';
import type { AppProps } from 'next/app';
import { Session } from 'next-auth';
import { SessionProvider } from 'next-auth/react';
import '../src/styles/globals.css';
import { ThemeProvider } from 'src/context/ThemeContext';
import { init } from 'src/lib/analytics';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_ID || '';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
      <header className="bg-gradient-to-r from-brandPrimary to-brandAccent p-4 text-white">
        <div className="container mx-auto flex items-center justify-between">
          <div className="text-xl font-bold">InterestYield</div>
          <nav>
            <a href="/" className="mr-4">Home</a>
            <a href="/pricing" className="mr-4">Pricing</a>
            <a href="/blog">Blog</a>
            <a href="/account">Account</a>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4">{children}</main>
      <footer className="border-t border-slate-200 dark:border-slate-700 p-4 text-sm text-center">
        © {new Date().getFullYear()} InterestYield. All rights reserved.
      </footer>
    </div>
  );
}

export default function MyApp({
  Component,
  pageProps
}: AppProps & { pageProps: { session?: Session } }) {
  useEffect(() => {
    init(GA_MEASUREMENT_ID);
  }, []);

  return (
    <SessionProvider session={pageProps?.session ?? null}>
      <ThemeProvider defaultTheme="light">
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </SessionProvider>
  );
}
