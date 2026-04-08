'use client';
import { useState } from 'react';
import { Bug } from 'lucide-react';

export default function SimulationControl() {
  const [isTrainingMode, setIsTrainingMode] = useState(true);
  const [isTriggering, setIsTriggering] = useState(false);

  const injectMockThreat = async () => {
    if (!isTrainingMode) return;

    setIsTriggering(true);

    try {
      // 👉 Replace this with real backend call later
      console.log("Simulated threat triggered");

      // fake delay to simulate backend
      await new Promise((res) => setTimeout(res, 500));

    } catch (err) {
      console.error("Simulation failed", err);
    } finally {
      setIsTriggering(false);
    }
  };

  return (
    <div className="mt-auto pt-4 border-t border-zinc-900">
      <div className="bg-zinc-900/50 rounded border border-zinc-800 p-3">

        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
            Training Mode
          </span>

          {/* Toggle */}
          <div
            onClick={() => setIsTrainingMode(!isTrainingMode)}
            className={`w-8 h-3 rounded-full relative cursor-pointer ${
              isTrainingMode ? 'bg-red-500/20' : 'bg-zinc-700'
            }`}
          >
            <div
              className={`absolute w-3 h-3 rounded-full transition-all ${
                isTrainingMode
                  ? 'right-0 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]'
                  : 'left-0 bg-zinc-400'
              }`}
            />
          </div>
        </div>

        {/* Button */}
        <button
          onClick={injectMockThreat}
          disabled={!isTrainingMode || isTriggering}
          className="w-full group relative overflow-hidden bg-zinc-800 hover:bg-red-900/20 border border-zinc-700 hover:border-red-900/50 py-2 rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="relative z-10 text-[10px] font-black text-zinc-400 group-hover:text-red-500 uppercase tracking-widest flex items-center justify-center gap-2">
            <Bug size={12} />
            {isTriggering ? 'Triggering...' : 'Trigger Simulation Event'}
          </span>
        </button>

      </div>
    </div>
  );
}