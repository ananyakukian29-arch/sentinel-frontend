export interface Detection {
  class: string;
  confidence: number;
  bbox: [number, number, number, number];
}

export interface YoloPayload {
  timestamp: number;
  node_id: string;
  threat_active: boolean;
  langgraph_status: string;
  snapshot_url?: string | null; // Added this line to catch his snapshot
  frame_width?: number;         // Added the '?' to make it optional
  frame_height?: number;        // Added the '?' to make it optional
  detections: Detection[];
}