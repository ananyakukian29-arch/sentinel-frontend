export interface Detection {
  class: string;
  confidence: number;
  bbox: [number, number, number, number]; 
}

export interface YoloPayload {
  timestamp: number;
  node_id: string;
  threat_active: boolean;
  detections: Detection[];
  frame_width?: number;
  frame_height?: number;
  langgraph_status: string;
}