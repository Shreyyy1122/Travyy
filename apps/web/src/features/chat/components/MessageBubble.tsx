import type { Message } from "@/features/chat/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  message: Message;
}

/* ============================================================
   CLEAN ESCAPED MARKDOWN
============================================================ */

function cleanItinerary(content: string): string {
  let cleaned = content;

  // ----------------------------------------------------------
  // Convert literal "\n" into actual line breaks
  // ----------------------------------------------------------

  cleaned = cleaned.replace(/\\n/g, "\n");

  // ----------------------------------------------------------
  // Convert literal "\r\n" into actual line breaks
  // ----------------------------------------------------------

  cleaned = cleaned.replace(/\\r\\n/g, "\n");

  // ----------------------------------------------------------
  // Remove repeated escaping.
  //
  // Examples:
  //
  // \#        -> #
  // \\#       -> #
  // \*\*      -> **
  // \\*\\*    -> **
  // ----------------------------------------------------------

  let previous = "";

  while (previous !== cleaned) {
    previous = cleaned;

    cleaned = cleaned.replace(
      /\\([#*_`[\]()])/g,
      "$1"
    );
  }

  // ----------------------------------------------------------
  // Remove backslashes before common Markdown characters
  // ----------------------------------------------------------

  cleaned = cleaned
    .replace(/\\#/g, "#")
    .replace(/\\\*/g, "*")
    .replace(/\\_/g, "_")
    .replace(/\\`/g, "`")
    .replace(/\\\[/g, "[")
    .replace(/\\\]/g, "]")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")");

  // ----------------------------------------------------------
  // Normalize excessive spaces
  // ----------------------------------------------------------

  cleaned = cleaned.replace(/\n{3,}/g, "\n\n");

  return cleaned.trim();
}

/* ============================================================
   MESSAGE BUBBLE
============================================================ */

export default function MessageBubble({
  message,
}: Props) {
  const isUser = message.role === "user";

  const content = cleanItinerary(message.content);

  return (
    <div
      className={`flex w-full ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* ======================================================
          USER MESSAGE
      ====================================================== */}

      {isUser ? (
        <div className="max-w-2xl rounded-2xl bg-cyan-500 px-5 py-4 text-sm leading-7 text-white shadow-lg">
          {message.content}
        </div>
      ) : (
        /* ====================================================
           AI MESSAGE
        ==================================================== */

        <div className="w-full max-w-5xl rounded-2xl border border-white/10 bg-[#111b2b] px-7 py-7 shadow-xl">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              /* =================================================
                 MAIN HEADINGS
              ================================================= */

              h1: ({ children }) => (
                <h1 className="mb-6 mt-2 text-3xl font-bold tracking-tight text-white">
                  {children}
                </h1>
              ),

              /* =================================================
                 DAY HEADINGS
              ================================================= */

              h2: ({ children }) => (
                <div className="mt-10 mb-5 border-b border-cyan-400/20 pb-4">
                  <h2 className="text-2xl font-bold text-cyan-300">
                    {children}
                  </h2>
                </div>
              ),

              /* =================================================
                 ACTIVITY HEADINGS
              ================================================= */

              h3: ({ children }) => (
                <h3 className="mt-6 mb-3 text-lg font-semibold text-white">
                  {children}
                </h3>
              ),

              /* =================================================
                 NORMAL TEXT
              ================================================= */

              p: ({ children }) => (
                <p className="mb-4 text-[15px] leading-7 text-slate-300">
                  {children}
                </p>
              ),

              /* =================================================
                 BOLD TEXT
              ================================================= */

              strong: ({ children }) => (
                <strong className="font-bold text-white">
                  {children}
                </strong>
              ),

              /* =================================================
                 DIVIDER
              ================================================= */

              hr: () => (
                <div className="my-8 h-px w-full bg-white/10" />
              ),

              /* =================================================
                 UNORDERED LIST
              ================================================= */

              ul: ({ children }) => (
                <ul className="mb-7 space-y-3">
                  {children}
                </ul>
              ),

              li: ({ children }) => (
                <li className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-slate-300">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />

                  <span>{children}</span>
                </li>
              ),

              /* =================================================
                 LINKS
              ================================================= */

              a: ({ children }) => (
                <span className="text-cyan-300">
                  {children}
                </span>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      )}
    </div>
  );
}