'use client';
import { useEffect, useRef } from 'react';
import { useAlertStore } from '../../store/useAlertStore';
import { io, Socket } from 'socket.io-client';
import { YoloPayload, Detection } from '../../types/sentinel';

export default function VideoCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const addAlert = useAlertStore((state) => state.addAlert);

  useEffect(() => {
    const socket: Socket = io('http://10.202.37.14:8000');

    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = (payload: YoloPayload) => {
      const rect = img.getBoundingClientRect();

      // 🔥 CRITICAL: sync canvas with displayed image
      canvas.width = rect.width;
      canvas.height = rect.height;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!payload.detections?.length) return;

      const scaleX = payload.frame_width
        ? rect.width / payload.frame_width
        : 1;

      const scaleY = payload.frame_height
        ? rect.height / payload.frame_height
        : 1;

      payload.detections.forEach((det: Detection) => {
        let [x_min, y_min, x_max, y_max] = det.bbox;

        // scale coordinates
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

        // ✅ FIX: prevent text going off-screen
        const text = `${det.class.toUpperCase()} (${Math.round(det.confidence * 100)}%)`;
        ctx.font = '14px monospace';
        ctx.fillStyle = color;

        const textY = y_min > 20 ? y_min - 5 : y_min + 15;
        ctx.fillText(text, x_min, textY);

        addAlert(det);
      });
    };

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
    <div className="relative w-full max-w-5xl aspect-video bg-black border border-slate-800 rounded-lg overflow-hidden">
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