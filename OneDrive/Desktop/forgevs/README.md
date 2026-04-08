# Sentinel-X: Autonomous Threat Triage

An enterprise-grade frontend command center for real-time AI threat detection. Built to ingest low-latency WebSocket streams from YOLOv8 inference nodes and present actionable intelligence to human operators.

## ⚡ Core Architecture
* **Framework:** Next.js 14 (App Router)
* **State Management:** Zustand (Immutable threat logging & alert deduplication)
* **Stream Rendering:** HTML5 Canvas Overlay via React Refs
* **Styling:** Tailwind CSS + Lucide Icons

## 🛡️ Key Features
1. **Zero-Latency Video Parsing:** Separates the raw MJPEG stream from the bounding-box rendering logic to maintain 30+ FPS.
2. **Threat Deduplication Engine:** Prevents operator fatigue by grouping identical threats within a 5-second window.
3. **Tactical Action Log:** Converts ephemeral video alerts into permanent, verifiable audit trails for security dispatch.
4. **Simulation Mode:** Built-in payload injection for training and system verification without requiring live hardware.

## 🚀 Deployment
\`\`\`bash
npm install
npm run dev
\`\`\`
*Requires the Sentinel-X FastAPI / YOLOv8 backend node to be active on port 8000.*