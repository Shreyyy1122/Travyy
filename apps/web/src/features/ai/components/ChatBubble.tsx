import type { ChatMessage } from "../types";
import { Bot, User, Copy } from "lucide-react";

type Props = {
  message: ChatMessage;
};

/* ============================================================
   CLEAN ITINERARY TEXT
============================================================ */

function cleanItineraryText(content: string) {
  return content
    // Convert literal \n into actual new lines
    .replace(/\\n/g, "\n")

    // Remove backslashes before markdown characters
    .replace(/\\([#*_`])/g, "$1")

    // Remove all markdown heading symbols
    .replace(/^#{1,6}\s*/gm, "")

    // Remove bold markdown symbols
    .replace(/\*\*/g, "")

    // Remove italic markdown symbols
    .replace(/\*/g, "")

    // Remove horizontal separators
    .replace(/^---+$/gm, "")

    // Remove markdown blockquote symbols
    .replace(/^>\s?/gm, "")

    // Remove excessive blank lines
    .replace(/\n{3,}/g, "\n\n")

    // Clean spaces
    .replace(/[ \t]+\n/g, "\n")

    .trim();
}

/* ============================================================
   FORMAT TEXT INTO SECTIONS
============================================================ */

function getLineStyle(line: string) {
  const text = line.trim();

  // Main sections
  if (
    text.includes("Trip Summary") ||
    text.includes("Daily Itinerary") ||
    text.includes("Hotels") ||
    text.includes("Restaurants") ||
    text.includes("Attractions") ||
    text.includes("Packing Tips") ||
    text.includes("Best Time to Visit") ||
    text.includes("Important Advice")
  ) {
    return "mt-8 mb-4 text-xl font-semibold text-cyan-300";
  }

  // Day headings
  if (/^DAY\s+\d+/i.test(text)) {
    return "mt-8 mb-4 border-b border-white/10 pb-3 text-xl font-semibold text-white";
  }

  // Time sections
  if (
    text.includes("Morning") ||
    text.includes("Afternoon") ||
    text.includes("Evening") ||
    text.includes("Transport") ||
    text.includes("Hotel") ||
    text.includes("Estimated Cost")
  ) {
    return "mt-5 text-base font-medium text-cyan-200";
  }

  return "text-sm leading-7 text-slate-300";
}

/* ============================================================
   CHAT BUBBLE
============================================================ */

export default function ChatBubble({ message }: Props) {
  const isUser = message.role === "user";

  const cleanContent = cleanItineraryText(message.content);

  async function copyMessage() {
    await navigator.clipboard.writeText(cleanContent);
  }

  return (
    <div
      className={`flex w-full ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex w-full gap-4 ${
          isUser
            ? "max-w-2xl flex-row-reverse"
            : "max-w-5xl"
        }`}
      >
        {/* Avatar */}

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            isUser
              ? "bg-cyan-500 text-white"
              : "bg-slate-800 text-cyan-300"
          }`}
        >
          {isUser ? (
            <User size={18} />
          ) : (
            <Bot size={18} />
          )}
        </div>

        {/* Message */}

        <div
          className={`w-full rounded-2xl ${
            isUser
              ? "bg-cyan-500 px-5 py-4 text-white shadow-lg"
              : "border border-slate-700 bg-slate-900 px-7 py-6 text-slate-100 shadow-xl"
          }`}
        >
          {/* USER MESSAGE */}

          {isUser ? (
            <p className="whitespace-pre-wrap text-sm leading-7">
              {message.content}
            </p>
          ) : (
            <>
              {/* AI ITINERARY */}

              <div className="space-y-1">
                {cleanContent.split("\n").map((line, index) => {
                  const text = line.trim();

                  // Empty line
                  if (!text) {
                    return (
                      <div
                        key={index}
                        className="h-3"
                      />
                    );
                  }

                  // Bullet points
                  if (
                    text.startsWith("- ") ||
                    text.startsWith("• ")
                  ) {
                    const item = text
                      .replace(/^-\s*/, "")
                      .replace(/^•\s*/, "");

                    return (
                      <div
                        key={index}
                        className="flex gap-3 py-1 text-sm leading-7 text-slate-300"
                      >
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />

                        <span>{item}</span>
                      </div>
                    );
                  }

                  return (
                    <p
                      key={index}
                      className={getLineStyle(text)}
                    >
                      {text}
                    </p>
                  );
                })}
              </div>

              {/* Copy Button */}

              <div className="mt-6 flex justify-end border-t border-white/5 pt-4">
                <button
                  onClick={copyMessage}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
                  title="Copy itinerary"
                >
                  <Copy size={16} />
                  Copy
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}