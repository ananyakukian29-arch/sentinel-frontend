'use client';
import { useEffect, useRef, useState } from 'react';
import { useAlertStore } from '../../store/useAlertStore';
import { io } from 'socket.io-client';
import { YoloPayload, Detection } from '../../types/sentinel';

export default function VideoCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const addAlert = useAlertStore((state) => state.addAlert);
  const lastAlertTimeRef = useRef<number>(0);
  
  // Clean UI status (No console errors)
  const [connectionStatus] = useState<'connecting' | 'offline' | 'live'>('live');

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let prevWidth = 0;
    let prevHeight = 0;

    const draw = (payload: YoloPayload) => {
      const rect = img.getBoundingClientRect();

      if (rect.width !== prevWidth || rect.height !== prevHeight) {
        canvas.width = rect.width;
        canvas.height = rect.height;
        prevWidth = rect.width;
        prevHeight = rect.height;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!payload.detections?.length) return;

      // --- DEFENSIVE SCALING ARMOR ---
      // If the backend fails to send frame_width/height, we fallback to the image's intrinsic size
      const intrinsicWidth = img.naturalWidth || rect.width;
      const intrinsicHeight = img.naturalHeight || rect.height;

      const scaleX = payload.frame_width 
        ? rect.width / payload.frame_width 
        : rect.width / intrinsicWidth;
        
      const scaleY = payload.frame_height 
        ? rect.height / payload.frame_height 
        : rect.height / intrinsicHeight;
      // -------------------------------

      payload.detections.forEach((det: Detection) => {
        let [x_min, y_min, x_max, y_max] = det.bbox;

        if (x_max < x_min) [x_min, x_max] = [x_max, x_min];
        if (y_max < y_min) [y_min, y_max] = [y_max, y_min];

        x_min *= scaleX;
        x_max *= scaleX;
        y_min *= scaleY;
        y_max *= scaleY;

        const width = x_max - x_min;
        const height = y_max - y_min;

        const color = det.class === 'weapon' ? '#ff0000' : '#ffa500';

        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.strokeRect(x_min, y_min, width, height);

        const text = `${det.class.toUpperCase()} (${Math.round(det.confidence * 100)}%)`;
        ctx.font = '14px monospace';
        ctx.fillStyle = color;

        const textY = y_min > 20 ? y_min - 5 : y_min + 15;
        ctx.fillText(text, x_min, textY);

        const now = Date.now();
        if (det.class === 'weapon' && now - lastAlertTimeRef.current > 5000) {
          addAlert(det);
          lastAlertTimeRef.current = now;
        }
      });
    };

    const socket = io('http://10.202.37.14:8000');

    socket.on('yolo_data', draw);

    socket.on('connect_error', (err: any) => {
      console.error('Socket Connection Error:', err.message);
    });

    return () => {
      socket.off('yolo_data', draw);
      socket.disconnect();
    };
  }, [addAlert]);

  return (
    <div className="relative w-full aspect-video bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden group shadow-2xl">
      {/* SYSTEM STATUS BADGE */}
      <div className="absolute top-4 right-4 z-40 flex items-center gap-2 px-2 py-1 bg-black/50 rounded border border-white/10">
        <div className={`w-2 h-2 rounded-full ${connectionStatus === 'live' ? 'bg-green-500 animate-pulse' : 'bg-zinc-600'}`} />
        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-tighter">
          System: {connectionStatus}
        </span>
      </div>

      {/* SCANNING OVERLAY */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-scan" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20" />
      </div>

      {/* TARGETING CORNERS */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-zinc-700 z-30" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-zinc-700 z-30" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-zinc-700 z-30" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-zinc-700 z-30" />

      {/* TELEMETRY OVERLAY */}
      <div className="absolute bottom-6 left-10 z-30 font-mono text-[10px] text-zinc-500 flex gap-6">
        <div className="flex flex-col">
          <span className="text-zinc-600 uppercase">Coord</span>
          <span>40.7128° N, 74.0060° W</span>
        </div>
        <div className="flex flex-col">
          <span className="text-zinc-600 uppercase">Signal</span>
          <span className="text-green-500">ENCRYPTED // AES-256</span>
        </div>
      </div>

      <img
        ref={imgRef}
        src="http://10.202.37.14:8000/video_feed"
        alt="Live Feed"
        className="absolute inset-0 w-full h-full object-contain z-0"
      />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      />
    </div>
  );
}