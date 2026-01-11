
export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  groundingUrls?: Array<{ title: string; uri: string }>;
}

export interface SearchResult {
  query: string;
  answer: string;
  urls: Array<{ title: string; uri: string }>;
  loading: boolean;
}
