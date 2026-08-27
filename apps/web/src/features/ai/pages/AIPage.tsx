import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import ChatBubble from "../components/ChatBubble";
import ChatInput from "../components/ChatInput";

import ChatSidebar from "../sidebar/ChatSidebar";

import { ChatProvider } from "../context/ChatProvider";
import useChatContext from "../hooks/useChatContext";

function ChatScreen() {
  const {
    messages,
    loading,
    sendMessage,

    sessions,
    currentSession,
    switchChat,
    newChat,
  } = useChatContext();

  const location = useLocation();

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    const prompt = location.state?.prompt;

    if (prompt) {
      sendMessage(prompt);
      window.history.replaceState({}, "");
    }
  }, []);

  return (
    <main className="flex h-screen bg-[#020817] text-white">
      <ChatSidebar
        sessions={sessions}
        currentId={currentSession?.id ?? ""}
        onSelect={switchChat}
        onNewChat={newChat}
      />

      <div className="flex flex-1 flex-col">
        {/* Header */}

        <div className="border-b border-slate-800 p-6">
          <h1 className="text-3xl font-bold">
            Travyy AI
          </h1>

          <p className="mt-2 text-slate-400">
            Your AI Travel Planner
          </p>
        </div>

        {/* Messages */}

        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <div className="mt-32 text-center">
              <h2 className="text-4xl font-bold">
                Where do you want to travel?
              </h2>

              <p className="mt-4 text-slate-400">
                Try asking...
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {[
                  "Plan a Goa trip",
                  "Best places in Ladakh",
                  "7 day Kerala itinerary",
                  "Budget Rajasthan trip",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => sendMessage(item)}
                    className="rounded-full border border-slate-700 bg-slate-900 px-5 py-3 hover:border-cyan-400"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {messages.map((message) => (
                <ChatBubble
                  key={message.id}
                  message={message}
                />
              ))}

              {loading && (
                <div className="animate-pulse text-slate-400">
                  Travyy AI is thinking...
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Input */}

        <div className="border-t border-slate-800 p-6">
          <ChatInput />
        </div>
      </div>
    </main>
  );
}

export default function AIPage() {
  return (
    <ChatProvider>
      <ChatScreen />
    </ChatProvider>
  );
}