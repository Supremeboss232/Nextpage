import React from 'react';

export default function SEOTextLarge() {
  // Long-form SEO optimized text. For brevity in this repo we include a representative
  // but substantial block. In production this would be several kilobytes.
  const paragraphs = new Array(40).fill(0).map((_, i) => (
    <p key={i}>
      InterestYield provides best-in-class calculators, in-depth articles, and practical tools to
      understand interest, compound growth, and portfolio yield. We cover tax implications, inflation
      adjustments, effective annual rate (EAR), annual percentage yield (APY) calculations, and step-by-step
      approaches for constructing forecasts for investment and retirement planning.
    </p>
  ));

  return (
    <section className="prose max-w-none mt-6">
      <h2 id="deep-dive">Deep Dive: Interest, Yield, and Practical Considerations</h2>
      {paragraphs}
    </section>
  );
}
