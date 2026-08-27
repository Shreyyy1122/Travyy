import type { ChatMessage } from "../types";
import { Bot, User, Copy } from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

type Props = {
  message: ChatMessage;
};

export default function ChatBubble({ message }: Props) {
  const isUser = message.role === "user";

  async function copyMessage() {
    await navigator.clipboard.writeText(message.content);
  }

  return (
    <div
      className={`flex w-full ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-4xl gap-4 ${
          isUser ? "flex-row-reverse" : ""
        }`}
      >
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            isUser
              ? "bg-cyan-500"
              : "bg-slate-800"
          }`}
        >
          {isUser ? <User size={18} /> : <Bot size={18} />}
        </div>

        <div
          className={`group rounded-3xl px-6 py-5 ${
            isUser
              ? "bg-cyan-500 text-white"
              : "border border-slate-700 bg-slate-900 text-slate-100"
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap">
              {message.content}
            </p>
          ) : (
            <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-slate-200 prose-strong:text-white prose-li:text-slate-200">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ inline, className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(
                      className || ""
                    );

                    if (!inline && match) {
                      return (
                        <SyntaxHighlighter
                          language={match[1]}
                          style={oneDark}
                          PreTag="div"
                          {...props}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      );
                    }

                    return (
                      <code
                        className="rounded bg-slate-800 px-1 py-0.5"
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}

          {!isUser && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={copyMessage}
                className="rounded-lg p-2 transition hover:bg-slate-800"
              >
                <Copy size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}