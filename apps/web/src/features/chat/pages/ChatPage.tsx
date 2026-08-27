import {
  ArrowLeft,
  ArrowUp,
  ChevronRight,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import TripResult from "../components/TripResult";

import { useChat } from "../hooks/useChat";

const suggestions = [
  "Plan a 5-day Goa trip under ₹25,000",
  "Plan a romantic Kerala trip",
  "7-day Rajasthan cultural trip",
  "Solo trip to Himachal Pradesh",
];

const popularDestinations = [
  {
    name: "Goa",
    subtitle: "Beaches • Food • Nightlife",
  },
  {
    name: "Kerala",
    subtitle: "Backwaters • Nature • Culture",
  },
  {
    name: "Rajasthan",
    subtitle: "Heritage • Forts • Culture",
  },
  {
    name: "Himachal",
    subtitle: "Mountains • Adventure",
  },
];

export default function ChatPage() {
  const { messages, loading, sendMessage, clearChat } = useChat();

  const [input, setInput] = useState("");

  const hasMessages = messages.length > 0;

  async function handleSend() {
    const text = input.trim();

    if (!text || loading) return;

    setInput("");

    await sendMessage(text);
  }

  function handleSuggestion(text: string) {
    setInput(text);
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  }

  return (
    <main className="min-h-screen bg-[#050816] text-white">
      {/* ================================================================ */}
      {/* BACKGROUND                                                       */}
      {/* ================================================================ */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.06] blur-[140px]" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-indigo-500/[0.06] blur-[150px]" />

        <div className="absolute inset-0 opacity-[0.02] [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:80px_80px]" />
      </div>

      {/* ================================================================ */}
      {/* HEADER                                                           */}
      {/* ================================================================ */}

      <header className="relative z-20 border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Back button */}

          <a
            href="/"
            className="flex items-center gap-3 text-slate-300 transition hover:text-white"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
              <ArrowLeft size={17} />
            </div>

            <span className="text-sm font-medium">
              Back to Travyy
            </span>
          </a>

          {/* Logo */}

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
              <Sparkles size={18} />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold text-white">
                Travyy AI
              </p>

              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-600">
                Travel Intelligence
              </p>
            </div>
          </div>

          {/* New trip */}

          {hasMessages ? (
            <button
              onClick={clearChat}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:bg-white/[0.04] hover:text-white"
            >
              New Trip
            </button>
          ) : (
            <div className="w-[75px]" />
          )}
        </div>
      </header>

      {/* ================================================================ */}
      {/* MAIN CONTENT                                                     */}
      {/* ================================================================ */}

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-73px)] max-w-5xl flex-col px-4 py-10 sm:px-6">
        {!hasMessages ? (
          <PlannerHome
            input={input}
            setInput={setInput}
            onSend={handleSend}
            onKeyDown={handleKeyDown}
            onSuggestion={handleSuggestion}
          />
        ) : (
          <ChatInterface
            messages={messages}
            input={input}
            setInput={setInput}
            loading={loading}
            onSend={handleSend}
            onKeyDown={handleKeyDown}
          />
        )}
      </section>
    </main>
  );
}

/* ========================================================================= */
/* PLANNER HOME                                                             */
/* ========================================================================= */

function PlannerHome({
  input,
  setInput,
  onSend,
  onKeyDown,
  onSuggestion,
}: {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  onSend: () => void;
  onKeyDown: (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => void;
  onSuggestion: (text: string) => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      {/* Intro */}

      <div className="max-w-3xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.08)]">
          <Sparkles size={28} />
        </div>

        <p className="mt-7 text-sm font-medium text-cyan-300">
          YOUR AI TRAVEL COMPANION
        </p>

        <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
          Where do you want to go?
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
          Tell Travyy about your destination, budget, dates and
          preferences. We'll turn your ideas into a personalized
          travel plan.
        </p>
      </div>

      {/* ================================================================ */}
      {/* INPUT                                                            */}
      {/* ================================================================ */}

      <div className="mt-10 w-full max-w-3xl">
        <div className="rounded-3xl border border-white/10 bg-[#0b1424]/90 p-3 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <textarea
            value={input}
            onChange={(event) =>
              setInput(event.target.value)
            }
            onKeyDown={onKeyDown}
            placeholder="Example: Plan a 5-day Goa trip for two people under ₹25,000..."
            rows={3}
            className="w-full resize-none bg-transparent px-4 py-3 text-sm leading-7 text-white outline-none placeholder:text-slate-600"
          />

          <div className="flex items-center justify-between border-t border-white/5 px-2 pt-3">
            <div className="hidden items-center gap-2 text-xs text-slate-600 sm:flex">
              <Sparkles size={13} />
              Travyy AI
            </div>

            <button
              onClick={onSend}
              disabled={!input.trim()}
              className="ml-auto flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Generate Trip
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================ */}
      {/* SUGGESTIONS                                                       */}
      {/* ================================================================ */}

      <div className="mt-7 w-full max-w-3xl">
        <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-slate-700">
          Try an example
        </p>

        <div className="grid gap-2 sm:grid-cols-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => onSuggestion(suggestion)}
              className="rounded-xl border border-white/5 bg-white/[0.025] px-4 py-3 text-left text-xs text-slate-400 transition hover:border-cyan-400/20 hover:bg-cyan-400/[0.04] hover:text-slate-200"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* ================================================================ */}
      {/* POPULAR DESTINATIONS                                             */}
      {/* ================================================================ */}

      <div className="mt-12 w-full max-w-4xl">
        <div className="mb-4">
          <p className="text-sm font-semibold text-white">
            Popular destinations
          </p>

          <p className="mt-1 text-xs text-slate-600">
            Start with a destination and customize everything
            later.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {popularDestinations.map((destination) => (
            <button
              key={destination.name}
              onClick={() =>
                onSuggestion(
                  `Plan a trip to ${destination.name}`
                )
              }
              className="group rounded-2xl border border-white/5 bg-white/[0.025] p-4 text-left transition hover:-translate-y-0.5 hover:border-cyan-400/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                <MapPin
                  size={16}
                  className="text-cyan-400"
                />

                <ChevronRight
                  size={15}
                  className="text-slate-700 transition group-hover:translate-x-1 group-hover:text-cyan-400"
                />
              </div>

              <p className="mt-4 text-sm font-semibold text-white">
                {destination.name}
              </p>

              <p className="mt-1 text-[11px] leading-5 text-slate-600">
                {destination.subtitle}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* CHAT INTERFACE                                                           */
/* ========================================================================= */

function ChatInterface({
  messages,
  input,
  setInput,
  loading,
  onSend,
  onKeyDown,
}: {
  messages: {
    role: "user" | "assistant";
    content: string;
  }[];
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  onSend: () => void;
  onKeyDown: (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
      {/* Conversation header */}

      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400">
          AI TRAVEL PLANNER
        </p>

        <h1 className="mt-2 text-2xl font-bold text-white">
          Your personalized journey
        </h1>
      </div>

      {/* ================================================================ */}
      {/* MESSAGES                                                         */}
      {/* ================================================================ */}
       {/* Messages */}
<div className="flex-1 space-y-5 pb-32">
  {messages.map((message, index) => (
    <MessageBubble
      key={`${message.role}-${index}`}
      role={message.role}
      content={message.content}
      loading={
        loading &&
        message.role === "assistant" &&
        index === messages.length - 1 &&
        !message.content
      }
    />
  ))}

  {/* Trip Result */}
  {messages.some(
    (message) =>
      message.role === "assistant" &&
      message.content.length > 300
  ) && <TripResult />}
</div>
      {/* ================================================================ */}
      {/* CHAT INPUT                                                       */}
      {/* ================================================================ */}

      <div className="fixed bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-[#050816] via-[#050816] to-transparent px-4 pb-5 pt-10">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-white/10 bg-[#0b1424]/95 p-2 shadow-2xl backdrop-blur-xl">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                onKeyDown={onKeyDown}
                rows={1}
                placeholder="Ask Travyy to modify your trip..."
                className="max-h-32 min-h-12 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-600"
              />

              <button
                onClick={onSend}
                disabled={!input.trim() || loading}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
                aria-label="Send message"
              >
                <ArrowUp size={18} />
              </button>
            </div>
          </div>

          <p className="mt-2 text-center text-[10px] text-slate-700">
            Travyy can make mistakes. Verify important travel
            information.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* MESSAGE BUBBLE                                                           */
/* ========================================================================= */

function MessageBubble({
  role,
  content,
  loading,
}: {
  role: "user" | "assistant";
  content: string;
  loading: boolean;
}) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-[95%] gap-3 ${
          isUser ? "flex-row-reverse" : ""
        }`}
      >
        {/* Avatar */}

        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
            isUser
              ? "bg-white/10 text-slate-300"
              : "bg-cyan-400/10 text-cyan-300"
          }`}
        >
          {isUser ? (
            <span className="text-xs font-bold">
              You
            </span>
          ) : (
            <Sparkles size={17} />
          )}
        </div>

        {/* Message */}

        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-cyan-400 text-slate-950"
              : "border border-white/10 bg-[#0b1424]"
          }`}
        >
          {loading ? (
            <div className="flex items-center gap-1 py-1">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" />

              <span
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400"
                style={{
                  animationDelay: "120ms",
                }}
              />

              <span
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400"
                style={{
                  animationDelay: "240ms",
                }}
              />
            </div>
          ) : (
            <div className="whitespace-pre-wrap text-sm leading-7 text-slate-200">
              {content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}