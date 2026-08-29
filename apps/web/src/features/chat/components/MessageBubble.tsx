import { useState } from "react";

import type { Message } from "@/features/chat/types";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Copy,
  Download,
  Check,
  FileDown,
} from "lucide-react";

import { jsPDF } from "jspdf";

interface Props {
  message: Message;
}

/* ============================================================
   CLEAN ESCAPED MARKDOWN
============================================================ */

function cleanItinerary(content: string): string {
  let cleaned = content;

  // Convert literal \r\n into actual line breaks
  cleaned = cleaned.replace(/\\r\\n/g, "\n");

  // Convert literal \n into actual line breaks
  cleaned = cleaned.replace(/\\n/g, "\n");

  // Remove repeated escaping
  let previous = "";

  while (previous !== cleaned) {
    previous = cleaned;

    cleaned = cleaned.replace(
      /\\([#*_`[\]()])/g,
      "$1"
    );
  }

  // Remove backslashes before common Markdown characters
  cleaned = cleaned
    .replace(/\\#/g, "#")
    .replace(/\\\*/g, "*")
    .replace(/\\_/g, "_")
    .replace(/\\`/g, "`")
    .replace(/\\\[/g, "[")
    .replace(/\\\]/g, "]")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")");

  // Normalize excessive blank lines
  cleaned = cleaned.replace(/\n{3,}/g, "\n\n");

  return cleaned.trim();
}

/* ============================================================
   CREATE PDF
============================================================ */

function generatePDF(content: string) {
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth =
    pdf.internal.pageSize.getWidth();

  const pageHeight =
    pdf.internal.pageSize.getHeight();

  const margin = 18;

  const contentWidth =
    pageWidth - margin * 2;

  let y = 20;

  /* ==========================================================
     HEADER
  ========================================================== */

  pdf.setFont("helvetica", "bold");

  pdf.setFontSize(25);

  pdf.setTextColor(
    6,
    182,
    212
  );

  pdf.text(
    "Travyy",
    margin,
    y
  );

  y += 8;

  pdf.setFont(
    "helvetica",
    "normal"
  );

  pdf.setFontSize(10);

  pdf.setTextColor(
    100,
    116,
    139
  );

  pdf.text(
    "Your AI Travel Companion",
    margin,
    y
  );

  y += 10;

  pdf.setDrawColor(
    200,
    200,
    200
  );

  pdf.line(
    margin,
    y,
    pageWidth - margin,
    y
  );

  y += 12;

  /* ==========================================================
     TITLE
  ========================================================== */

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.setFontSize(18);

  pdf.setTextColor(
    15,
    23,
    42
  );

  pdf.text(
    "Your Travel Itinerary",
    margin,
    y
  );

  y += 12;

  const lines =
    content.split("\n");

  lines.forEach((line) => {
    const text =
      line.trim();

    /* Empty line */

    if (!text) {
      y += 4;
      return;
    }

    /* Check page space */

    if (
      y >
      pageHeight - 25
    ) {
      pdf.addPage();

      y = 20;
    }

    /* ========================================================
       DETECT HEADINGS
    ======================================================== */

    const isH1 =
      /^#\s+/.test(text);

    const isH2 =
      /^##\s+/.test(text);

    const isH3 =
      /^###\s+/.test(text);

    const isBullet =
      /^[-*•]\s+/.test(
        text
      );

    /* ========================================================
       H1
    ======================================================== */

    if (isH1) {
      const heading =
        text.replace(
          /^#\s+/,
          ""
        );

      pdf.setFont(
        "helvetica",
        "bold"
      );

      pdf.setFontSize(18);

      pdf.setTextColor(
        15,
        23,
        42
      );

      const wrapped =
        pdf.splitTextToSize(
          heading,
          contentWidth
        );

      pdf.text(
        wrapped,
        margin,
        y
      );

      y +=
        wrapped.length * 8 +
        5;

      return;
    }

    /* ========================================================
       H2
    ======================================================== */

    if (isH2) {
      const heading =
        text.replace(
          /^##\s+/,
          ""
        );

      y += 4;

      pdf.setFont(
        "helvetica",
        "bold"
      );

      pdf.setFontSize(15);

      pdf.setTextColor(
        8,
        145,
        178
      );

      const wrapped =
        pdf.splitTextToSize(
          heading,
          contentWidth
        );

      pdf.text(
        wrapped,
        margin,
        y
      );

      y +=
        wrapped.length * 7 +
        4;

      return;
    }

    /* ========================================================
       H3
    ======================================================== */

    if (isH3) {
      const heading =
        text.replace(
          /^###\s+/,
          ""
        );

      pdf.setFont(
        "helvetica",
        "bold"
      );

      pdf.setFontSize(12);

      pdf.setTextColor(
        30,
        41,
        59
      );

      const wrapped =
        pdf.splitTextToSize(
          heading,
          contentWidth
        );

      pdf.text(
        wrapped,
        margin,
        y
      );

      y +=
        wrapped.length * 6 +
        2;

      return;
    }

    /* ========================================================
       BULLET POINT
    ======================================================== */

    if (isBullet) {
      const bulletText =
        text.replace(
          /^[-*•]\s+/,
          ""
        );

      pdf.setFont(
        "helvetica",
        "normal"
      );

      pdf.setFontSize(10.5);

      pdf.setTextColor(
        51,
        65,
        85
      );

      const wrapped =
        pdf.splitTextToSize(
          bulletText,
          contentWidth - 7
        );

      pdf.setFillColor(
        6,
        182,
        212
      );

      pdf.circle(
        margin + 2,
        y - 1.2,
        1,
        "F"
      );

      pdf.text(
        wrapped,
        margin + 7,
        y
      );

      y +=
        wrapped.length * 5.5;

      return;
    }

    /* ========================================================
       NORMAL TEXT
    ======================================================== */

    pdf.setFont(
      "helvetica",
      "normal"
    );

    pdf.setFontSize(10.5);

    pdf.setTextColor(
      51,
      65,
      85
    );

    const wrapped =
      pdf.splitTextToSize(
        text,
        contentWidth
      );

    pdf.text(
      wrapped,
      margin,
      y
    );

    y +=
      wrapped.length * 5.5;
  });

  /* ==========================================================
     FOOTER
  ========================================================== */

  const totalPages =
    pdf.getNumberOfPages();

  for (
    let page = 1;
    page <= totalPages;
    page++
  ) {
    pdf.setPage(page);

    pdf.setFont(
      "helvetica",
      "normal"
    );

    pdf.setFontSize(8);

    pdf.setTextColor(
      148,
      163,
      184
    );

    pdf.text(
      `Generated by Travyy AI • Page ${page} of ${totalPages}`,
      margin,
      pageHeight - 10
    );
  }

  /* ==========================================================
     SAVE PDF
  ========================================================== */

  const date =
    new Date()
      .toISOString()
      .split("T")[0];

  pdf.save(
    `Travyy-Travel-Itinerary-${date}.pdf`
  );
}

/* ============================================================
   MESSAGE BUBBLE
============================================================ */

export default function MessageBubble({
  message,
}: Props) {
  const isUser =
    message.role === "user";

  const content =
    cleanItinerary(
      message.content
    );

  const [copied, setCopied] =
    useState(false);

  /* ==========================================================
     COPY
  ========================================================== */

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(
        content
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(
        "Failed to copy message:",
        error
      );
    }
  }

  /* ==========================================================
     DOWNLOAD PDF
  ========================================================== */

  function downloadPDF() {
    try {
      generatePDF(content);
    } catch (error) {
      console.error(
        "Failed to generate PDF:",
        error
      );
    }
  }

  return (
    <div
      className={`flex w-full ${
        isUser
          ? "justify-end"
          : "justify-start"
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
          {/* ==================================================
              MARKDOWN CONTENT
          ================================================== */}

          <ReactMarkdown
            remarkPlugins={[
              remarkGfm,
            ]}
            components={{
              /* Main Heading */

              h1: ({
                children,
              }) => (
                <h1 className="mb-6 mt-2 text-3xl font-bold tracking-tight text-white">
                  {children}
                </h1>
              ),

              /* Day Heading */

              h2: ({
                children,
              }) => (
                <div className="mb-5 mt-10 border-b border-cyan-400/20 pb-4">
                  <h2 className="text-2xl font-bold text-cyan-300">
                    {children}
                  </h2>
                </div>
              ),

              /* Activity Heading */

              h3: ({
                children,
              }) => (
                <h3 className="mb-3 mt-6 text-lg font-semibold text-white">
                  {children}
                </h3>
              ),

              /* Normal Text */

              p: ({
                children,
              }) => (
                <p className="mb-4 text-[15px] leading-7 text-slate-300">
                  {children}
                </p>
              ),

              /* Bold */

              strong: ({
                children,
              }) => (
                <strong className="font-bold text-white">
                  {children}
                </strong>
              ),

              /* Divider */

              hr: () => (
                <div className="my-8 h-px w-full bg-white/10" />
              ),

              /* Unordered List */

              ul: ({
                children,
              }) => (
                <ul className="mb-7 space-y-3">
                  {children}
                </ul>
              ),

              /* List Item */

              li: ({
                children,
              }) => (
                <li className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-slate-300">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />

                  <span>
                    {children}
                  </span>
                </li>
              ),

              /* Links */

              a: ({
                children,
              }) => (
                <span className="text-cyan-300">
                  {children}
                </span>
              ),
            }}
          >
            {content}
          </ReactMarkdown>

          {/* ==================================================
              ACTION BUTTONS
          ================================================== */}

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
            {/* COPY BUTTON */}

            <button
              onClick={copyMessage}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
            >
              {copied ? (
                <>
                  <Check
                    size={16}
                    className="text-emerald-400"
                  />

                  Copied
                </>
              ) : (
                <>
                  <Copy size={16} />

                  Copy
                </>
              )}
            </button>

            {/* DOWNLOAD PDF BUTTON */}

            <button
              onClick={downloadPDF}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-5 py-2.5 text-sm font-bold text-[#020817] shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] hover:from-cyan-300 hover:to-cyan-400 hover:shadow-cyan-500/30"
            >
              <FileDown size={17} />

              <Download size={16} />

              Download PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}