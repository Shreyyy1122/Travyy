import type { ChatRequest } from "@/features/chat/types";

const API_URL = "http://127.0.0.1:8000/chat/stream";

export async function streamChat(
  body: ChatRequest,
  onChunk: (chunk: string) => void
) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to connect to backend: ${response.status}`
    );
  }

  if (!response.body) {
    throw new Error("No response stream received");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, {
        stream: true,
      });

      onChunk(chunk);
    }
  } finally {
    reader.releaseLock();
  }
}