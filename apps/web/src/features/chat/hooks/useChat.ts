import { useState } from "react";
import type { Message } from "@/features/chat/types";
import { streamChat } from "../services/chat";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(text: string) {
    if (!text.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: text,
    };

    const assistantMessage: Message = {
      role: "assistant",
      content: "",
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      assistantMessage,
    ]);

    setLoading(true);

    try {
      await streamChat(
        {
          messages: [...messages, userMessage],
        },
        (chunk) => {
          setMessages((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = {
              ...copy[copy.length - 1],
              content:
                copy[copy.length - 1].content + chunk,
            };
            return copy;
          });
        }
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    messages,
    loading,
    sendMessage,
    clearChat: () => setMessages([]),
  };
}