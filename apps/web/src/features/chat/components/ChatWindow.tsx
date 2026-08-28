import { useEffect, useRef } from "react";
import type { Message } from "@/features/chat/types";
import MessageBubble from "./MessageBubble";

interface Props {
  messages: Message[];
}

export default function ChatWindow({
  messages,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        {messages.map((message, index) => (
          <MessageBubble
            key={index}
            message={message}
          />
        ))}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}