import { Plus } from "lucide-react";
import ChatHistoryItem from "./ChatHistoryItem";
import type { ChatSession } from "../chatTypes";

type Props = {
  sessions: ChatSession[];
  currentId: string;
  onSelect: (id: string) => void;
  onNewChat: () => void;
};

export default function ChatSidebar({
  sessions,
  currentId,
  onSelect,
  onNewChat,
}: Props) {
  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-800 bg-[#0b1120]">
      <div className="p-5">
        <button
          onClick={onNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 font-semibold hover:bg-cyan-400"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto px-3 pb-4">
        {sessions.map((session) => (
          <ChatHistoryItem
            key={session.id}
            title={session.title}
            active={session.id === currentId}
            onClick={() => onSelect(session.id)}
          />
        ))}
      </div>
    </aside>
  );
}