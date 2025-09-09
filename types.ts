export interface User {
  name: string;
  email: string;
}

export interface AnalysisResultData {
  verdict: 'Likely Real' | 'Potential Deepfake Detected';
  confidence: number;
  explanation: string;
  observations: string[];
}

export interface HistoryEntry {
  id: string;
  fileName: string;
  type: 'video' | 'image';
  timestamp: string;
  result: AnalysisResultData;
}