import type { ChatRequest } from "@/features/chat/types";

const API_URL = "http://localhost:8000/chat/stream";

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
    throw new Error("Failed to connect");
  }

  const reader = response.body?.getReader();

  if (!reader) return;

  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    onChunk(decoder.decode(value));
  }
}