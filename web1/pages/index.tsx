import React from 'react';
import Head from 'next/head';

function FormulaBlock({ children }: { children: React.ReactNode }) {
  return (
    <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-x-auto text-sm">
      <code>{children}</code>
    </pre>
  );
}

/**
 * The landing page includes an extensive, large Interest & Yield SEO section.
 * The content intentionally is verbose and educational; in a real project this could be split.
 */
export default function HomePage() {
  // Very large SEO text block for "Interest & Yield" educational content.
  const longSEO = `
Interest & Yield: Comprehensive, Exhaustive, and Authoritative Guide

Welcome to InterestYield — your comprehensive resource for understanding interest, yield, compounding,
investment returns, inflation adjustments, tax considerations, portfolio-level projections, and advanced
simulation techniques for scenario planning. This page consolidates textbook definitions, practical
examples, numerical step-throughs, code-friendly formulas, and real-world considerations to help you
make meaningful financial decisions. The following content is intentionally detailed for SEO and deep
user education.

Section: Core Definitions

Interest (simple): The cost paid for the use of borrowed capital or the return earned on an investment when
returns are calculated only on the initial principal amount.

Simple Interest formula:
SimpleInterest = P * r * t
Where:
- P is the principal amount (initial investment)
- r is the annual interest rate (in decimal, e.g., 5% = 0.05)
- t is time in years

Compound Interest: When interest is calculated on the initial principal and also on the accumulated interest
from previous periods. The compounding frequency defines how often interest is added to the principal.

Compound Interest formula:
FutureValue = P * (1 + r / n)^(n * t)
Interest = FutureValue - P
Where:
- P: principal
- r: annual nominal interest rate (decimal)
- n: number of compounding periods per year (e.g., 12 for monthly)
- t: years

Continuous Compounding:
A = P * e^(r * t)
Interest = A - P

Variable Rate / Effective Annual Rate (EAR):
EAR = (1 + r/n)^(n) - 1
r is nominal annual rate, n compounding periods per year.

Examples (worked numeric computations):

Example 1 — Simple Interest:
P = 10,000 USD
r = 5% = 0.05
t = 3 years

SimpleInterest = P * r * t = 10000 * 0.05 * 3 = 1500 USD
Total = P + SimpleInterest = 11500 USD

Example 2 — Compound Interest (Monthly):
P = 10,000 USD
r = 5% = 0.05
n = 12
t = 10 years

FutureValue = 10000 * (1 + 0.05 / 12)^(12 * 10)
Step 1: 0.05 / 12 = 0.004166666666667
Step 2: 1 + 0.004166666666667 = 1.004166666666667
Step 3: exponent = 12 * 10 = 120
Step 4: 1.004166666666667 ^ 120 ≈ 1.64700949769028
FutureValue ≈ 10000 * 1.64700949769028 = 16470.0949769028 USD
Interest earned ≈ 6470.09 USD

Example 3 — Continuous Compounding:
P = 10,000 USD
r = 5% = 0.05
t = 10 years

A = 10000 * e^(0.05 * 10) = 10000 * e^0.5 ≈ 10000 * 1.64872127070013 = 16487.2127070013 USD
Interest ≈ 6487.21 USD

Detailed Derivations and Interpretations:

1. Relationship between nominal and effective rates:
If you have a nominal annual rate 'r' compounded 'n' times per year,
the effective annual rate (EAR) expresses yearly growth factoring compounding:
EAR = (1 + r/n)^(n) - 1

2. Continuous compounding limit:
As n → ∞, (1 + r/n)^(n) → e^r, where e is Euler's number.

3. Inflation-adjusted returns (real return)
NominalReturn = (FutureValue / PresentValue) - 1
RealReturn ≈ ((1 + NominalReturn) / (1 + InflationRate)) - 1
When rates are small, you can use approximation: RealReturn ≈ NominalReturn - InflationRate

4. Tax treatment and after-tax yield:
AfterTaxYield = PreTaxYield * (1 - TaxRate)
Different instruments have different tax treatments: qualified dividends, capital gains (long-term), interest from bonds, municipal bonds (often tax-exempt at federal level), etc.

5. Fee-adjusted returns:
NetReturn = GrossReturn - Fees
For recurring percentage-based fees (e.g., 0.75% AUM annually), compoundable fee drag must be considered:
EffectiveFeeFactor = (1 - feeRate)^(years)
This reduces the terminal value multiplicatively, and so must be accounted for in simulation.

6. Monte Carlo Simulation Overview (High-level):
Monte Carlo uses random sampling to model the probability of different outcomes in a process that cannot easily be predicted due to the intervention of random variables.
Typical steps:
- Define initial state (P, contributions, frequency, durations)
- Define return distribution (e.g., monthly returns sampled from a normal distribution with mu and sigma)
- Run N trials (e.g., 10,000) where each trial evolves the portfolio by sampling returns per period and applying contributions/withdrawals.
- Aggregate trial results to percentiles, mean, median, and tail risk measures (VaR, CVaR).

7. Scenario-based planning vs stochastic simulation:
Scenario planning enumerates deterministic alternate futures (e.g., high-growth, stagflation) while stochastic Monte Carlo provides probabilistic distributions.

8. Combining multiple asset classes:
When modeling a diversified portfolio, returns are derived from weighted returns of each asset class:
PortfolioReturn = sum_i (w_i * r_i)
Covariances between asset classes are critical for accurate volatility estimation: Var(Portfolio) = w^T Σ w

9. Rebalancing strategies:
- No rebalancing: Let weights drift
- Periodic rebalance: Monthly/Quarterly/Annually to restore target weights
- Threshold rebalance: Rebalance only when allocation diverges beyond band
Each strategy impacts turnover, fees, and realized returns.

10. Tax-aware withdrawal sequencing:
When optimizing withdrawals; sequence assets or withdrawal types to minimize taxes (e.g., taxable accounts first vs tax-deferred, Roth conversion ladders).

11. Sensitivity analysis:
Assess how small changes in inputs (rate, volatility, fees) influence final outcomes; compute partial derivatives (dFV/dr) for small shifts.

12. Machine-friendly formulas (for copy-paste into calculators or code):

SimpleInterest(P, r, t) => P * r * t
CompoundFutureValue(P, r, n, t) => P * Math.pow(1 + r / n, n * t)
ContinuousFutureValue(P, r, t) => P * Math.exp(r * t)

Illustrative Computational Examples (multi-step):
- Monthly contributions: use future value of series
FV_series = contribution * [ ( (1 + r/n)^(n*t) - 1 ) / (r/n) ]
This assumes contributions at period end. For contributions at period beginning (annuity due) multiply by (1 + r/n).

Example with contributions:
P = 5000
monthlyContribution = 200
r = 0.06
n = 12
t = 20

FV_principal = 5000 * (1 + 0.06/12)^(12*20)
FV_series = 200 * ( ( (1 + 0.06/12)^(12*20) - 1 ) / (0.06/12) )
Total = FV_principal + FV_series

Practical Notes and Edge Cases:
- Negative rates: All formulas hold but require careful evaluation for continuous compounding when r is negative.
- Zero rate or zero duration: returns are principal only; guard division by zero when computing series formula (use direct fallback).
- Extremely large n or t: Use high-precision arithmetic if needed; double precision is usually sufficient for typical durations.
- Currency conversions: convert all cash flows to a single currency using forward rates or spot with adjustment for hedging costs.

Regulatory & Compliance Considerations:
- Disclose sources and assumptions
- Include risk disclaimers and not investment advice
- For production systems, ensure data lineage, reproducibility, and audit logs for simulations

Appendix: Code-snippet friendly formulas (JS / TS)

Simple interest
SimpleInterest = (P: number, r: number, t: number) => P * r * t

Compound future value
FutureValue = (P: number, r: number, n: number, t: number) => P * Math.pow(1 + r / n, n * t)

Continuous compounding
FutureValue = (P: number, r: number, t: number) => P * Math.exp(r * t)

Monthly contribution future value (end of period)
FV_series = (c: number, r: number, n: number, t: number) => {
  const ratePer = r / n;
  const periods = n * t;
  if (ratePer === 0) return c * periods;
  return c * ((Math.pow(1 + ratePer, periods) - 1) / ratePer);
}

We also provide an Interactive Simulator (client-side) and server endpoints to run more intense simulations. The site includes calculators that compute exact numeric outputs, step-by-step derivations, and CSV / PDF export endpoints for records.

Please explore the calculators below.
`.repeat(50); // replicate large text to create a long SEO section

  return (
    <>
      <Head>
        <title>Interest & Yield — InterestYield</title>
        <meta name="description" content="In-depth guide to interest, yield, compounding, and portfolio simulations. Includes formulas and calculators." />
        <meta name="robots" content="index,follow" />
      </Head>

      <section className="prose-giant">
        <h1 className="text-4xl font-extrabold mb-4">Interest & Yield — Deep Dive</h1>
        <p className="mb-6">Explore comprehensive definitions, formulas, and large-scale examples. This page is intentionally verbose for educational purposes and SEO coverage.</p>

        <h2>Key formulas</h2>
        <FormulaBlock>
{`// Simple interest
SimpleInterest = P * r * t

// Compound interest
FutureValue = P * (1 + r/n)^(n * t)
Interest = FutureValue - P

// Continuous compounding
A = P * e^(r * t)`}
        </FormulaBlock>

        <h2>Worked examples</h2>
        <p>Below we show precise arithmetic steps for several common examples.</p>

        <h3>Compound interest monthly — P=10000, r=0.05, n=12, t=10</h3>
        <FormulaBlock>
{`P = 10000
r = 0.05
n = 12
t = 10

Step 1: r/n = 0.05 / 12 = 0.004166666666667
Step 2: (1 + r/n) = 1.004166666666667
Step 3: exponent = n * t = 120
Step 4: (1.0041667)^120 ≈ 1.64700949769028
FutureValue ≈ 10000 * 1.64700949769028 = 16470.0949769028`}
        </FormulaBlock>

        <h2>Extensive educational content</h2>
        <div>
          {longSEO.split('\n').map((line, idx) => (
            // eslint-disable-next-line react/no-array-index-key
            <p key={idx} style={{ marginBottom: '0.4rem' }}>{line}</p>
          ))}
        </div>

        <h2>Quick calculators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 border rounded">
            <h3 className="font-semibold">Simple Interest Calculator</h3>
            <p className="text-sm text-slate-600">Compute P * r * t</p>
            <SimpleInterestCalculator />
          </div>

          <div className="p-4 border rounded">
            <h3 className="font-semibold">Compound Interest Calculator</h3>
            <p className="text-sm text-slate-600">Compute future value with compounding or continuous compounding</p>
            <CompoundInterestCalculator />
          </div>
        </div>

        <hr className="my-8" />
        <p className="text-xs text-slate-500">This site is for educational purposes only and not investment advice. See Terms & Privacy for details.</p>
      </section>
    </>
  );
}

/* SimpleInterestCalculator inline component */
function SimpleInterestCalculator() {
  const [principal, setPrincipal] = React.useState<string>('10000');
  const [rate, setRate] = React.useState<string>('5');
  const [time, setTime] = React.useState<string>('3');
  const [result, setResult] = React.useState<{ interest: number; total: number } | null>(null);

  function calculate() {
    const P = Math.max(0, Number(principal) || 0);
    const r = Math.max(0, (Number(rate) || 0) / 100);
    const t = Math.max(0, Number(time) || 0);
    const interest = P * r * t;
    const total = P + interest;
    setResult({ interest, total });
  }

  return (
    <div>
      <div className="space-y-2">
        <label className="block">
          Principal (USD)
          <input type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} className="mt-1 block w-full rounded border p-2" min="0" />
        </label>
        <label className="block">
          Annual Rate (%) 
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="mt-1 block w-full rounded border p-2" step="0.01" />
        </label>
        <label className="block">
          Time (years)
          <input type="number" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1 block w-full rounded border p-2" min="0" />
        </label>
        <button onClick={calculate} className="mt-2 px-4 py-2 bg-brandPrimary text-white rounded">Calculate</button>
      </div>
      {result && (
        <div className="mt-3 text-sm bg-slate-50 dark:bg-slate-800 p-3 rounded">
          <div>Interest: <strong>${result.interest.toFixed(2)}</strong></div>
          <div>Total: <strong>${result.total.toFixed(2)}</strong></div>
        </div>
      )}
    </div>
  );
}

/* CompoundInterestCalculator inline component */
function CompoundInterestCalculator() {
  const [principal, setPrincipal] = React.useState<string>('10000');
  const [rate, setRate] = React.useState<string>('5');
  const [time, setTime] = React.useState<string>('10');
  const [frequency, setFrequency] = React.useState<string>('12');
  const [continuous, setContinuous] = React.useState<boolean>(false);
  const [result, setResult] = React.useState<{ interest: number; total: number } | null>(null);

  function calculate() {
    const P = Math.max(0, Number(principal) || 0);
    const r = Math.max(0, (Number(rate) || 0) / 100);
    const t = Math.max(0, Number(time) || 0);
    if (continuous) {
      const A = P * Math.exp(r * t);
      const interest = A - P;
      setResult({ interest, total: A });
      return;
    }
    const n = Math.max(1, Number(frequency) || 1);
    const A = P * Math.pow(1 + r / n, n * t);
    const interest = A - P;
    setResult({ interest, total: A });
  }

  return (
    <div>
      <div className="space-y-2">
        <label className="block">
          Principal (USD)
          <input type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} className="mt-1 block w-full rounded border p-2" min="0" />
        </label>
        <label className="block">
          Annual Rate (%) 
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="mt-1 block w-full rounded border p-2" step="0.01" />
        </label>
        <label className="block">
          Time (years)
          <input type="number" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1 block w-full rounded border p-2" min="0" />
        </label>
        <label className="block">
          Compounding Frequency (n) — monthly=12, quarterly=4, annual=1
          <input type="number" value={frequency} onChange={(e) => setFrequency(e.target.value)} className="mt-1 block w-full rounded border p-2" min="1" disabled={continuous} />
        </label>
        <label className="flex items-center space-x-2">
          <input type="checkbox" checked={continuous} onChange={(e) => setContinuous(e.target.checked)} />
          <span>Use continuous compounding</span>
        </label>
        <button onClick={calculate} className="mt-2 px-4 py-2 bg-brandAccent text-white rounded">Calculate</button>
      </div>
      {result && (
        <div className="mt-3 text-sm bg-slate-50 dark:bg-slate-800 p-3 rounded">
          <div>Interest: <strong>${result.interest.toFixed(2)}</strong></div>
          <div>Total: <strong>${result.total.toFixed(2)}</strong></div>
        </div>
      )}
    </div>
  );
}
