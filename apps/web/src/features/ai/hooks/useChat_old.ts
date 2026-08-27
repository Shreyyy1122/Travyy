import { useEffect, useState } from "react";

import type { ChatMessage } from "../types";

import { streamMessage } from "../services/stream";

import {
  loadHistory,
  saveHistory,
  clearHistory,
} from "../services/history";

export default function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    loadHistory()
  );

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    saveHistory(messages);
  }, [messages]);

  async function sendMessage(content: string) {
    if (!content.trim() || loading) return;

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

    const updated = [
      ...messages,
      userMessage,
      assistantMessage,
    ];

    setMessages(updated);

    try {
      await streamMessage(
        [...messages, userMessage],
        (chunk) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantId
                ? {
                    ...msg,
                    content: msg.content + chunk,
                  }
                : msg
            )
          );
        }
      );
    } catch (err) {
      console.error(err);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? {
                ...msg,
                content:
                  "❌ Failed to contact Travyy AI.",
              }
            : msg
        )
      );
    } finally {
      setLoading(false);
    }
  }

  function newChat() {
    clearHistory();
    setMessages([]);
  }

  return {
    messages,
    loading,
    sendMessage,
    newChat,
  };
}