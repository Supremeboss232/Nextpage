import React, { useState } from 'react';
import { addToNewsletter } from '@/lib/mail';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    try {
      await addToNewsletter(email, ['newsletter']);
      setMsg('Subscribed — check your email');
      setEmail('');
    } catch (err) {
      setMsg('Failed to subscribe');
    }
  }

  return (
    <footer className="bg-gray-50 dark:bg-gray-800 border-t mt-8">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <h3 className="font-semibold">InterestYield</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Tools to understand interest, yield and portfolio growth.</p>
        </div>
        <div>
          <h4 className="font-medium">Company</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li><a href="/about">About</a></li>
            <li><a href="/press">Press</a></li>
            <li><a href="/careers">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium">Newsletter</h4>
          <form onSubmit={handleSubscribe} className="flex space-x-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="px-3 py-2 border rounded-md flex-1"
            />
            <button type="submit" className="px-3 py-2 bg-brandPrimary text-white rounded-md">Subscribe</button>
          </form>
          {msg && <p className="mt-2 text-sm">{msg}</p>}
        </div>
      </div>
      <div className="border-t pt-4 text-center text-sm text-gray-600 dark:text-gray-400">© {new Date().getFullYear()} InterestYield — All rights reserved</div>
    </footer>
  );
}
