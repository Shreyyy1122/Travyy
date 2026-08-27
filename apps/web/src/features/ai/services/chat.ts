import axios from "axios";
import type { ChatMessage } from "../types";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export async function sendMessage(
  messages: ChatMessage[]
): Promise<string> {
  const response = await api.post("/chat/", {
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  });

  return response.data.reply;
}