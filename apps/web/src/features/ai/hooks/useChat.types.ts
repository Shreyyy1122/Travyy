import type { ChatMessage } from "../types";

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UseChatReturn {
  sessions: ChatSession[];
  currentSession: ChatSession | null;

  messages: ChatMessage[];

  loading: boolean;

  sendMessage: (content: string) => Promise<void>;

  newChat: () => void;

  switchChat: (id: string) => void;

  deleteChat: (id: string) => void;
}