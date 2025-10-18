import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center space-x-2">
            <img src="/public/assets/logo/logo.svg" alt="Logo" className="h-8 w-8" />
            <span className="font-bold text-lg">InterestYield</span>
          </a>
        </Link>
        <nav className="space-x-4 hidden md:flex">
          <Link href="/pricing"><a className="hover:underline">Pricing</a></Link>
          <Link href="/docs"><a className="hover:underline">Docs</a></Link>
          <Link href="/blog"><a className="hover:underline">Blog</a></Link>
          <Link href="/account"><a className="hover:underline">Account</a></Link>
        </nav>
        <div className="flex items-center space-x-2">
          <Link href="/signin"><a className="text-sm bg-brandAccent text-white px-3 py-1 rounded">Sign in</a></Link>
        </div>
      </div>
    </header>
  );
}
