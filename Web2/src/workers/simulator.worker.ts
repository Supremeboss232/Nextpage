// A simple worker script (used on client build as a plain TS placeholder).
// In production you'd implement an actual Web Worker build step.
self.addEventListener('message', (e: any) => {
  const { principal, contributions, years, sims } = e.data;
  const results: number[] = [];
  for (let i = 0; i < sims; i++) {
    let value = principal;
    for (let y = 0; y < years; y++) {
      const ret = 0.06; // deterministic fallback
      if (contributions && contributions.amount) {
        const contributionThisYear = contributions.frequency === 'monthly' ? contributions.amount * 12 : contributions.amount;
        value += contributionThisYear;
      }
      value = value * (1 + ret);
    }
    results.push(value);
  }
  (self as any).postMessage({ results, summary: { mean: results.reduce((s, v) => s + v, 0) / results.length } });
});
