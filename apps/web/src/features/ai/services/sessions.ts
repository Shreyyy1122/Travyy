import type { ChatSession } from "../chatTypes";

const STORAGE_KEY = "travyy_sessions";

export function loadSessions(): ChatSession[] {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) return [];

  try {
    const sessions = JSON.parse(data);

    return sessions.map((session: any) => ({
      ...session,
      createdAt: new Date(session.createdAt),
      updatedAt: new Date(session.updatedAt),
      messages: session.messages.map((m: any) => ({
        ...m,
        createdAt: new Date(m.createdAt),
      })),
    }));
  } catch {
    return [];
  }
}

export function saveSessions(sessions: ChatSession[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(sessions)
  );
}

export function clearSessions() {
  localStorage.removeItem(STORAGE_KEY);
}