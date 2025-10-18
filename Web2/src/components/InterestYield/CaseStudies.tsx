import React from 'react';

export default function CaseStudies() {
  const case1 = {
    id: 'case1',
    title: 'Retirement Investor — Conservative',
    inputs: { principal: 50000, yearlyContribution: 6000, rate: 0.05, years: 25 },
    results: null
  };

  return (
    <section>
      <h3>Case Studies</h3>
      <div className="grid md:grid-cols-3 gap-4">
        <article className="p-4 border rounded">
          <h4>{case1.title}</h4>
          <p><strong>Inputs:</strong></p>
          <pre>{JSON.stringify(case1.inputs, null, 2)}</pre>
          <p><a className="text-brandPrimary" href={`/api/export/case-study?id=${case1.id}`}>Download CSV</a></p>
        </article>

        <article className="p-4 border rounded">
          <h4>Case Study 2</h4>
          <p>High-growth tech portfolio example...</p>
          <p><a className="text-brandPrimary" href="/api/export/case-study?id=case2">Download CSV</a></p>
        </article>

        <article className="p-4 border rounded">
          <h4>Case Study 3</h4>
          <p>Dividend income portfolio example...</p>
          <p><a className="text-brandPrimary" href="/api/export/case-study?id=case3">Download CSV</a></p>
        </article>
      </div>
    </section>
  );
}
