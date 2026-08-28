import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import {
  Sparkles,
  MapPin,
  CalendarDays,
  Wallet,
  Compass,
  Plane,
  ArrowRight,
} from "lucide-react";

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

      window.history.replaceState(
        {},
        document.title,
        window.location.pathname
      );
    }
  }, [location.state, sendMessage]);

  const suggestions = [
    {
      title: "Weekend Escape",
      description: "Quick and refreshing trip ideas",
      prompt: "Plan a 3 day weekend trip under ₹15000",
      icon: CalendarDays,
    },
    {
      title: "Budget Adventure",
      description: "Explore more while spending less",
      prompt: "Plan a budget trip under ₹20000",
      icon: Wallet,
    },
    {
      title: "Explore India",
      description: "Discover amazing destinations",
      prompt: "Suggest the best destinations to visit in India",
      icon: Compass,
    },
    {
      title: "Plan My Journey",
      description: "Create a complete personalized itinerary",
      prompt:
        "Help me plan a personalized trip based on my budget and interests",
      icon: Plane,
    },
  ];

  return (
    <main className="flex h-screen overflow-hidden bg-[#020817] text-white">
      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <ChatSidebar
        sessions={sessions}
        currentId={currentSession?.id ?? ""}
        onSelect={switchChat}
        onNewChat={newChat}
      />

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <section className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Background Glow */}

        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[120px]" />

        {/* =====================================================
            HEADER
        ====================================================== */}

        <header className="relative z-10 flex items-center justify-between border-b border-slate-800/80 bg-[#020817]/80 px-6 py-4 backdrop-blur-xl md:px-10">
          <div className="flex items-center gap-4">
            {/* Logo */}

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
              <Sparkles
                size={21}
                className="text-cyan-300"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white">
                  Travyy AI
                </h1>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-cyan-300">
                  BETA
                </span>
              </div>

              <p className="text-xs text-slate-500">
                Your intelligent travel companion
              </p>
            </div>
          </div>

          {/* Status */}

          <div className="hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-2 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs text-slate-400">
              AI Online
            </span>
          </div>
        </header>

        {/* =====================================================
            CHAT AREA
        ====================================================== */}

        <div className="relative z-10 flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            /* =================================================
                EMPTY STATE
            ================================================= */

            <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col items-center justify-center px-6 py-16">
              {/* Hero Icon */}

              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-[28px] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/20 to-blue-500/10 shadow-[0_0_50px_rgba(34,211,238,0.12)]">
                <MapPin
                  size={34}
                  className="text-cyan-300"
                />
              </div>

              {/* Heading */}

              <div className="max-w-2xl text-center">
                <div className="mb-4 flex items-center justify-center gap-2">
                  <Sparkles
                    size={15}
                    className="text-cyan-300"
                  />

                  <span className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">
                    AI Travel Planner
                  </span>
                </div>

                <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
                  Where will your next
                  <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                    journey take you?
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-400 md:text-lg">
                  Tell Travyy your destination, budget and
                  duration. We'll help you create a personalized
                  travel experience.
                </p>
              </div>

              {/* =================================================
                  QUICK SUGGESTIONS
              ================================================= */}

              <div className="mt-12 grid w-full max-w-4xl gap-4 sm:grid-cols-2">
                {suggestions.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.title}
                      onClick={() =>
                        sendMessage(item.prompt)
                      }
                      className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900"
                    >
                      {/* Hover Glow */}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-400/0 via-cyan-400/0 to-cyan-400/5 opacity-0 transition group-hover:opacity-100" />

                      <div className="relative flex items-start justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 text-cyan-300 transition group-hover:bg-cyan-400/10">
                          <Icon size={20} />
                        </div>

                        <ArrowRight
                          size={18}
                          className="text-slate-600 transition-all group-hover:translate-x-1 group-hover:text-cyan-300"
                        />
                      </div>

                      <h3 className="relative mt-5 font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="relative mt-2 text-sm text-slate-500">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Example */}

              <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
                <span>Try asking:</span>

                <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5 text-slate-400">
                  Plan a 5-day Goa trip under ₹25,000
                </span>
              </div>
            </div>
          ) : (
            /* =================================================
                MESSAGES
            ================================================= */

            <div className="mx-auto w-full max-w-6xl px-5 py-8 md:px-10">
              <div className="space-y-8">
                {messages.map((message) => (
                  <ChatBubble
                    key={message.id}
                    message={message}
                  />
                ))}

                {/* AI LOADING */}

                {loading && (
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10">
                      <Sparkles
                        size={17}
                        className="text-cyan-300"
                      />
                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-1">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.3s]" />

                          <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.15s]" />

                          <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />
                        </div>

                        <span className="text-sm text-slate-400">
                          Travyy is planning your journey...
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            </div>
          )}
        </div>

        {/* =====================================================
            INPUT
        ====================================================== */}

        <div className="relative z-20 border-t border-slate-800/80 bg-[#020817]/90 px-5 py-5 backdrop-blur-xl md:px-10">
          <div className="mx-auto max-w-5xl">
            <ChatInput />

            <p className="mt-3 text-center text-[11px] text-slate-600">
              Travyy AI can make mistakes. Always verify important
              travel information.
            </p>
          </div>
        </div>
      </section>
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