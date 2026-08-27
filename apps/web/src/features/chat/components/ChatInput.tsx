import { useState } from "react";
import { Send } from "lucide-react";

interface Props {
  onSend: (text: string) => void;
  loading: boolean;
}

export default function ChatInput({
  onSend,
  loading,
}: Props) {
  const [text, setText] = useState("");

  function handleSend() {
    if (!text.trim() || loading) return;

    onSend(text);
    setText("");
  }

  return (
    <div className="border-t border-white/10 p-4">
      <div className="flex gap-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Ask me anything about your trip..."
          className="flex-1 rounded-xl border border-white/10 bg-zinc-900 px-5 py-4 outline-none"
        />

        <button
          onClick={handleSend}
          disabled={loading}
          className="rounded-xl bg-cyan-500 px-5 text-white hover:bg-cyan-400 disabled:opacity-50"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}