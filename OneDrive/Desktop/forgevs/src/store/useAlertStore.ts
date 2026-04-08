import { create } from 'zustand';
import { Detection } from '../types/sentinel';

export interface Alert extends Detection {
  id: string;
  timestamp: number;
}

interface AlertStore {
  alerts: Alert[];
  addAlert: (detection: Detection) => void;
  resolveAlert: (id: string) => void;
}

export const useAlertStore = create<AlertStore>((set) => ({
  alerts: [],
  addAlert: (detection) => set((state) => {
    const now = Date.now();
    const existingIdx = state.alerts.findIndex(a => a.class === detection.class);

    // Deduplication Logic: If the same threat was seen in the last 5 seconds, ignore the spam.
    if (existingIdx !== -1 && (now - state.alerts[existingIdx].timestamp) < 5000) {
      const updatedAlerts = [...state.alerts];
      updatedAlerts[existingIdx].timestamp = now; // Silently refresh the timestamp
      return { alerts: updatedAlerts };
    }

    // New Threat: Add to the top of the queue (keep max 10 to prevent memory leaks)
    const newAlert: Alert = {
      ...detection,
      id: Math.random().toString(36).substring(2, 9),
      timestamp: now,
    };
    return { alerts: [newAlert, ...state.alerts].slice(0, 10) };
  }),
  resolveAlert: (id) => set((state) => ({
    alerts: state.alerts.filter(a => a.id !== id)
  }))
}));