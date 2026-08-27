import { useState } from "react";
import { Send } from "lucide-react";
import useChatContext from "../hooks/useChatContext";

export default function ChatInput() {
  const [value, setValue] = useState("");

  const { sendMessage, loading } = useChatContext();

  async function handleSend() {
    if (!value.trim()) return;

    const message = value;

    setValue("");

    await sendMessage(message);
  }

  return (
    <div className="flex gap-3">
      <textarea
        rows={2}
        value={value}
        disabled={loading}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
          }
        }}
        placeholder="Ask Travyy AI anything..."
        className="flex-1 resize-none rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-white outline-none focus:border-cyan-400"
      />

      <button
        onClick={handleSend}
        disabled={loading}
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500 transition hover:bg-cyan-400 disabled:opacity-50"
      >
        <Send size={20} />
      </button>
    </div>
  );
}