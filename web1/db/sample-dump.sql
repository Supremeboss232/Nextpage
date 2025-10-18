-- Sample SQL dump with a handful of historical price entries and transactions.
-- This file is intentionally small for local development but can be expanded for load testing.

CREATE TABLE IF NOT EXISTS price_history (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  ticker text NOT NULL,
  price numeric NOT NULL,
  recorded_at timestamp with time zone NOT NULL
);

INSERT INTO price_history (ticker, price, recorded_at) VALUES
('AAPL', 150.12, now() - interval '10 days'),
('AAPL', 155.34, now() - interval '9 days'),
('VTI', 200.00, now() - interval '8 days'),
('GOOG', 2500.00, now() - interval '7 days');

CREATE TABLE IF NOT EXISTS transactions_sample (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id text,
  date timestamp with time zone,
  type text,
  amount numeric,
  currency text,
  description text
);

INSERT INTO transactions_sample (portfolio_id, date, type, amount, currency, description) VALUES
('pf1', now() - interval '365 days', 'BUY', 10000, 'USD', 'Initial investment'),
('pf1', now() - interval '200 days', 'BUY', 2000, 'USD', 'Monthly contribution'),
('pf2', now() - interval '400 days', 'BUY', 7500, 'USD', 'Initial tech allocation');
