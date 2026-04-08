import VideoCanvas from '../src/components/dashboard/VideoCanvas';
import AlertQueue from '../src/components/dashboard/AlertQueue';
import { Activity, Cpu, Wifi, ShieldAlert } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex flex-col h-screen bg-zinc-950 overflow-hidden font-sans">
      
      {/* TOP SECTION: VIDEO & QUEUE */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT COLUMN: TELEMETRY & VIDEO */}
        <div className="w-3/4 h-full p-4 flex flex-col gap-4">
          <header className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 rounded-md">
                <ShieldAlert className="text-red-500 w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white tracking-widest uppercase">
                  SENTINEL<span className="text-red-500">-X</span>
                </h1>
                <p className="text-zinc-500 text-xs font-mono">AUTONOMOUS THREAT TRIAGE</p>
              </div>
            </div>

            <div className="flex gap-6 text-sm font-mono">
              <div className="flex items-center gap-2">
                <Activity className="text-green-500 w-4 h-4" />
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-[10px] uppercase">Node Status</span>
                  <span className="text-zinc-300">ONLINE</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="text-blue-500 w-4 h-4" />
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-[10px] uppercase">YOLOv8 Latency</span>
                  <span className="text-zinc-300">24ms</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Wifi className="text-zinc-400 w-4 h-4" />
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-[10px] uppercase">Stream FPS</span>
                  <span className="text-zinc-300">30.0</span>
                </div>
              </div>
            </div>
          </header>

          <div className="flex-1 relative rounded-lg border border-zinc-800 bg-black shadow-2xl overflow-hidden">
            <VideoCanvas />
          </div>
        </div>

        {/* RIGHT COLUMN: ALERT QUEUE */}
        <div className="w-1/4 h-full">
           <AlertQueue />
        </div>
      </div>

      {/* FOOTER TICKER */}
      <footer className="h-8 bg-zinc-900 border-t border-zinc-800 flex items-center px-4 overflow-hidden">
        <div className="flex gap-8 animate-marquee whitespace-nowrap text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
          <span>[SYSTEM] Kernel active...</span>
          <span className="text-blue-500"> [NETWORK] PING 10.202.37.14 : 12ms</span>
          <span> [AI] YOLOv8 Model Loaded: v8.0.21...</span>
          <span className="text-red-500"> [STATUS] Threat Detection Engine: ARMED</span>
          <span> [MEMORY] Heap usage: 142MB / 2048MB...</span>
          <span>[SYSTEM] Awaiting Operator Input...</span>
        </div>
      </footer>
      
    </main>
  );
}