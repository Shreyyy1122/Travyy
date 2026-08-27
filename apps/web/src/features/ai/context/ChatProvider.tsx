import {
  createContext,
  ReactNode,
} from "react";

import useChat from "../hooks/useChat";

type ChatContextType = ReturnType<typeof useChat>;

export const ChatContext =
  createContext<ChatContextType | null>(null);

type Props = {
  children: ReactNode;
};

export function ChatProvider({
  children,
}: Props) {
  const chat = useChat();

  return (
    <ChatContext.Provider value={chat}>
      {children}
    </ChatContext.Provider>
  );
}