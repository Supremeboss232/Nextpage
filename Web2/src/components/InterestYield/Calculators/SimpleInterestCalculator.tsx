import React, { useState } from 'react';

interface Props {
  defaultPrincipal?: number;
  defaultRate?: number;
  defaultTime?: number;
  onCalculate?: (result: { interest: number; total: number }) => void;
}

export default function SimpleInterestCalculator({
  defaultPrincipal = 10000,
  defaultRate = 5,
  defaultTime = 10,
  onCalculate
}: Props) {
  const [P, setP] = useState<number>(defaultPrincipal);
  const [r, setR] = useState<number>(defaultRate);
  const [t, setT] = useState<number>(defaultTime);
  const [result, setResult] = useState<{ interest: number; total: number } | null>(null);

  function calculate() {
    if (P <= 0 || r <= 0 || t <= 0) return;
    const interest = P * (r / 100) * t;
    const total = P + interest;
    const res = { interest, total };
    setResult(res);
    if (onCalculate) onCalculate(res);
  }

  return (
    <div className="p-4 border rounded-md">
      <h4 className="font-semibold">Simple Interest Calculator</h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
        <div>
          <label className="text-sm">Principal (P)</label>
          <input type="number" value={P} onChange={(e) => setP(Number(e.target.value))} className="border px-2 py-1 rounded w-full" min="0" />
        </div>
        <div>
          <label className="text-sm">Annual Rate (%)</label>
          <input type="number" value={r} onChange={(e) => setR(Number(e.target.value))} className="border px-2 py-1 rounded w-full" step="0.01" min="0" />
        </div>
        <div>
          <label className="text-sm">Time (years)</label>
          <input type="number" value={t} onChange={(e) => setT(Number(e.target.value))} className="border px-2 py-1 rounded w-full" min="0" />
        </div>
      </div>
      <div className="mt-3">
        <button type="button" onClick={calculate} className="px-3 py-2 bg-brandPrimary text-white rounded">Calculate</button>
      </div>
      {result && (
        <div className="mt-3">
          <div>Interest: ${result.interest.toFixed(2)}</div>
          <div>Total: ${result.total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}
