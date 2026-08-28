import { useState } from "react";

import type {
  Message,
} from "@/features/chat/types";

import { streamChat } from "../services/chat";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);

  const [loading, setLoading] =
    useState(false);

  async function sendMessage(
    text: string
  ) {
    if (!text.trim()) {
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: text,
    };

    const assistantMessage: Message = {
      role: "assistant",
      content: "",
    };

    // Create the complete updated message list first.
    const updatedMessages = [
      ...messages,
      userMessage,
    ];

    // Show user message and empty assistant message.
    setMessages([
      ...updatedMessages,
      assistantMessage,
    ]);

    setLoading(true);

    try {
      await streamChat(
        {
          messages: updatedMessages,
        },

        // Explicitly type chunk as string.
        (chunk: string) => {
          setMessages((prev) => {
            const copy = [...prev];

            const lastIndex =
              copy.length - 1;

            const lastMessage =
              copy[lastIndex];

            if (
              lastMessage?.role ===
              "assistant"
            ) {
              copy[lastIndex] = {
                ...lastMessage,

                content:
                  lastMessage.content +
                  chunk,
              };
            }

            return copy;
          });
        }
      );
    } catch (error) {
      console.error(
        "Chat error:",
        error
      );

      setMessages((prev) => {
        const copy = [...prev];

        const lastIndex =
          copy.length - 1;

        if (
          copy[lastIndex]?.role ===
          "assistant"
        ) {
          copy[lastIndex] = {
            role: "assistant",
            content:
              "Sorry, something went wrong while generating your trip.",
          };
        }

        return copy;
      });
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages([]);
  }

  return {
    messages,
    loading,
    sendMessage,
    clearChat,
  };
}