import type { ChatMessage } from "../types";

const STORAGE_KEY = "travyy-chat-history";

export function saveHistory(messages: ChatMessage[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(messages)
  );
}

export function loadHistory(): ChatMessage[] {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) return [];

  try {
    const parsed = JSON.parse(data);

    return parsed.map((msg: any) => ({
      ...msg,
      createdAt: new Date(msg.createdAt),
    }));
  } catch {
    return [];
  }
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}