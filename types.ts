
export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface MediaLink {
  id: string;
  url: string;
  thumbnail?: string;
}

export interface EditSession {
  originalImage: string | null;
  editedImage: string | null;
  isProcessing: boolean;
  prompt: string;
  error: string | null;
}

export enum Tab {
  SOLUTIONS = 'solutions',
  AI_LAB = 'lab',
  ASSISTANT = 'assistant',
  ABOUT = 'about'
}
