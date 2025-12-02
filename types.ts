export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string; // Markdown content
  category: string;
  createdAt: number;
  size: number; // In bytes (simulated)
  isOffline: boolean;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  MINER = 'MINER',
  VAULT = 'VAULT',
  READER = 'READER'
}

export interface SystemStats {
  totalDocs: number;
  usedStorage: string;
  lastSync: string;
  connectionStatus: 'ONLINE' | 'OFFLINE';
}
