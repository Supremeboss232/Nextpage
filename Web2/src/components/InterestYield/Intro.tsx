import React from 'react';

export default function Intro() {
  // This component contains large, SEO-oriented explanatory content.
  // The content includes exact formulas and numeric worked examples.
  const P = 10000;
  const r = 0.05;
  const n = 12;
  const t = 10;
  const simpleInterest = P * r * t;
  const simpleTotal = P + simpleInterest;
  const compoundA = P * Math.pow(1 + r / n, n * t);
  const compoundInterest = compoundA - P;
  const continuousA = P * Math.exp(r * t);
  const continuousInterest = continuousA - P;

  return (
    <section className="prose max-w-none">
      <h2 id="interest-intro">Interest & Yield — Comprehensive Guide</h2>
      <p>
        Understanding interest and yield is fundamental when projecting savings, retirement funds, or investment returns.
        This guide explains the difference between simple interest and compound interest, provides exact formulas,
        and walks through detailed numeric examples so you can apply them to real-world portfolios.
      </p>

      <h3>Simple Interest (formula)</h3>
      <p>
        Simple Interest = P × r × t
        <br />
        Where:
      </p>
      <ul>
        <li>P = principal (initial amount)</li>
        <li>r = annual interest rate (as decimal)</li>
        <li>t = time in years</li>
      </ul>
      <p>Example (numeric): P = {P}, r = {r}, t = {t}</p>
      <p>Simple Interest = {P} × {r} × {t} = {simpleInterest.toFixed(2)}</p>
      <p>Total after {t} years = {simpleTotal.toFixed(2)}</p>

      <h3>Compound Interest (formula)</h3>
      <p>
        Compound Interest = P × (1 + r / n)^(n × t) − P
        <br />
        Where n is the number of compounding periods per year.
      </p>
      <p>Example (numeric, monthly compounding): P = {P}, r = {r}, n = {n}, t = {t}</p>
      <p>Future Value = {P} × (1 + {r} / {n})^({n} × {t}) = {compoundA.toFixed(2)}</p>
      <p>Compound Interest = {compoundInterest.toFixed(2)}</p>

      <h3>Continuous Compounding</h3>
      <p>
        For continuous compounding:
        <br />
        A = P × e^(r × t)
      </p>
      <p>Example continuous compounding: Future Value = {continuousA.toFixed(2)} (Interest = {continuousInterest.toFixed(2)})</p>

      <h3>Notes on Practical Use</h3>
      <ul>
        <li>
          Compound frequency matters — daily vs monthly vs annually can materially affect long-horizon returns.
        </li>
        <li>
          Real-world returns are stochastic. Use Monte Carlo simulations for distributions; deterministic formulas give central tendencies.
        </li>
        <li>
          Consider inflation and taxes when converting nominal returns to real returns.
        </li>
      </ul>

      <h3 id="worked-examples">Extended Worked Examples</h3>
      <p>
        The next sections include interactive calculators for simple and compound interest and a Monte Carlo simulator to project
        a portfolio with recurring contributions and variable returns.
      </p>
    </section>
  );
}
