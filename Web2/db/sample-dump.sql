-- Sample SQL dump (trimmed for example)
-- This file is intentionally lightweight in this repository.
-- In production you might place 10k+ rows for load testing.
CREATE TABLE IF NOT EXISTS price_history (
  id serial PRIMARY KEY,
  ticker text NOT NULL,
  date date NOT NULL,
  price numeric NOT NULL
);

INSERT INTO price_history (ticker, date, price) VALUES
('VTI', '2020-01-01', 150.00),
('VTI', '2020-02-01', 155.00),
('AAPL', '2020-01-01', 75.00),
('AAPL', '2020-02-01', 80.00);
