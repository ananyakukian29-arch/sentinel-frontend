'use client';
import { useAlertStore } from '../../store/useAlertStore';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

export default function AlertQueue() {
  const { alerts, resolveAlert } = useAlertStore();

  const handleDispatch = async (id: string, threatClass: string) => {
    try {
      // 1. Send the signal to Kishan's backend
      await fetch('http://10.202.37.14:8000/dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id, class: threatClass })
      });
      
      // 2. Clear the alert from your UI
      resolveAlert(id);
      console.log(`[DISPATCH SUCCESS] Signal sent for: ${threatClass}`);
      
    } catch (error) {
      console.error("FAILED TO DISPATCH. Is Kishan's server running?", error);
    }
  };

  return (
    <div className="w-full h-full bg-zinc-950 border-l border-zinc-800 p-4 flex flex-col">
      <div className="mb-4 pb-4 border-b border-zinc-800">
        <h2 className="text-xl font-bold text-white tracking-wider flex items-center gap-2">
          <AlertTriangle className="text-red-500" />
          ACTIVE THREATS
        </h2>
        <p className="text-zinc-500 text-sm mt-1">Awaiting Operator Verification</p>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-2">
        {alerts.length === 0 ? (
          <div className="text-zinc-600 text-center mt-10 text-sm flex flex-col items-center">
            <ShieldCheck className="w-12 h-12 mb-2 opacity-20" />
            No active threats detected.
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className="bg-zinc-900 border border-red-900/50 rounded-lg p-4 animate-in slide-in-from-right-2">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-red-500 font-mono text-sm font-bold bg-red-500/10 px-2 py-1 rounded">
                    {alert.class.toUpperCase()} DETECTED
                  </span>
                  <div className="text-zinc-400 text-xs mt-2">
                    Confidence: {(alert.confidence * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="text-xs text-zinc-500 font-mono">
                  {new Date(alert.timestamp).toLocaleTimeString()}
                </div>
              </div>
              
              <button 
                onClick={() => handleDispatch(alert.id, alert.class)}
                className="w-full mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm"
              >
                DISPATCH AUTHORITIES
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}