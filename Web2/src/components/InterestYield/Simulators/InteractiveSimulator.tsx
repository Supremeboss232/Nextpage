import React, { useState } from 'react';

interface Contribution {
  amount: number;
  frequency: 'monthly' | 'yearly' | 'one-time';
}

interface RateDist {
  name: string;
  rate: number;
  weight: number;
}

interface Props {
  initialPrincipal: number;
  contributions?: Contribution;
  rateDistribution?: RateDist[];
}

export default function InteractiveSimulator({ initialPrincipal, contributions, rateDistribution }: Props) {
  const [years, setYears] = useState<number>(10);
  const [sims, setSims] = useState<number>(1000);
  const [result, setResult] = useState<any>(null);
  const [running, setRunning] = useState(false);

  async function runSim() {
    setRunning(true);
    setResult(null);
    try {
      const res = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          principal: initialPrincipal,
          contributions: contributions || { amount: 0, frequency: 'one-time' },
          years,
          sims
        })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: (err as Error).message });
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="p-4 border rounded-md">
      <h4 className="font-semibold">Interactive Simulator</h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
        <div>
          <label className="text-sm">Years</label>
          <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="border px-2 py-1 rounded w-full" min="1" />
        </div>
        <div>
          <label className="text-sm">Simulations</label>
          <input type="number" value={sims} onChange={(e) => setSims(Number(e.target.value))} className="border px-2 py-1 rounded w-full" min="10" />
        </div>
        <div className="flex items-end">
          <button type="button" onClick={runSim} className="px-3 py-2 bg-brandPrimary text-white rounded" disabled={running}>
            {running ? 'Running...' : 'Run Simulation'}
          </button>
        </div>
      </div>
      {result && (
        <div className="mt-3">
          <pre className="text-xs overflow-auto bg-gray-100 p-2 rounded">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
