import { useEffect, useState } from "react";

import type { ChatMessage } from "../types";
import type {
  ChatSession,
  UseChatReturn,
} from "./useChat.types";

import {
  loadSessions,
  saveSessions,
} from "../services/sessions";

import { streamMessage } from "../services/stream";

export default function useChat(): UseChatReturn {
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const stored = loadSessions();

    if (stored.length > 0) return stored;

    return [
      {
        id: crypto.randomUUID(),
        title: "New Chat",
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  });

  const [currentId, setCurrentId] = useState(
    () => loadSessions()[0]?.id ?? crypto.randomUUID()
  );

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  const currentSession =
    sessions.find((s) => s.id === currentId) ??
    sessions[0];

  const messages = currentSession?.messages ?? [];

  function switchChat(id: string) {
    setCurrentId(id);
  }

  function newChat() {
    const session: ChatSession = {
      id: crypto.randomUUID(),
      title: "New Chat",
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setSessions((prev) => [session, ...prev]);
    setCurrentId(session.id);
  }

  function deleteChat(id: string) {
    const filtered = sessions.filter(
      (s) => s.id !== id
    );

    if (filtered.length === 0) {
      const session: ChatSession = {
        id: crypto.randomUUID(),
        title: "New Chat",
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      setSessions([session]);
      setCurrentId(session.id);
      return;
    }

    setSessions(filtered);

    if (currentId === id) {
      setCurrentId(filtered[0].id);
    }
  }

  async function sendMessage(content: string) {
    if (!content.trim()) return;
    if (loading) return;
    if (!currentSession) return;

    setLoading(true);

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      createdAt: new Date(),
    };

    const assistantId = crypto.randomUUID();

    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      createdAt: new Date(),
    };

    const updatedMessages = [
      ...currentSession.messages,
      userMessage,
      assistantMessage,
    ];

    setSessions((prev) =>
      prev.map((session) =>
        session.id === currentId
          ? {
              ...session,
              title:
                session.messages.length === 0
                  ? content.substring(0, 40)
                  : session.title,
              messages: updatedMessages,
              updatedAt: new Date(),
            }
          : session
      )
    );

    try {
      await streamMessage(
        [...currentSession.messages, userMessage],
        (chunk) => {
          setSessions((prev) =>
            prev.map((session) => {
              if (session.id !== currentId) return session;

              return {
                ...session,
                updatedAt: new Date(),
                messages: session.messages.map((msg) =>
                  msg.id === assistantId
                    ? {
                        ...msg,
                        content: msg.content + chunk,
                      }
                    : msg
                ),
              };
            })
          );
        }
      );
    } catch (error) {
      console.error(error);

      setSessions((prev) =>
        prev.map((session) => {
          if (session.id !== currentId) return session;

          return {
            ...session,
            messages: session.messages.map((msg) =>
              msg.id === assistantId
                ? {
                    ...msg,
                    content:
                      "❌ Failed to contact Travyy AI.",
                  }
                : msg
            ),
          };
        })
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    sessions,
    currentSession,
    messages,
    loading,
    sendMessage,
    newChat,
    switchChat,
    deleteChat,
  };
}