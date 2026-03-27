"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";
type View = "conversa" | "texto";

export interface Utterance {
  speaker: string;
  text: string;
  start: number;
  end: number;
}

interface TranscriptionResultProps {
  status: Status;
  utterances: Utterance[];
  text: string;
  error: string | null;
}

// Colors cycle through these for speakers A, B, C...
const SPEAKER_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  A: { bg: "bg-blue-100 dark:bg-blue-950", text: "text-blue-800 dark:text-blue-200", label: "bg-blue-500" },
  B: { bg: "bg-emerald-100 dark:bg-emerald-950", text: "text-emerald-800 dark:text-emerald-200", label: "bg-emerald-500" },
  C: { bg: "bg-amber-100 dark:bg-amber-950", text: "text-amber-800 dark:text-amber-200", label: "bg-amber-500" },
  D: { bg: "bg-purple-100 dark:bg-purple-950", text: "text-purple-800 dark:text-purple-200", label: "bg-purple-500" },
  E: { bg: "bg-pink-100 dark:bg-pink-950", text: "text-pink-800 dark:text-pink-200", label: "bg-pink-500" },
  F: { bg: "bg-cyan-100 dark:bg-cyan-950", text: "text-cyan-800 dark:text-cyan-200", label: "bg-cyan-500" },
};

const DEFAULT_COLOR = {
  bg: "bg-zinc-100 dark:bg-zinc-800",
  text: "text-zinc-800 dark:text-zinc-200",
  label: "bg-zinc-500",
};

function formatTime(ms: number): string {
  const totalSecs = Math.floor(ms / 1000);
  const m = Math.floor(totalSecs / 60).toString().padStart(2, "0");
  const s = (totalSecs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function wordCount(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

export default function TranscriptionResult({
  status,
  utterances,
  text,
  error,
}: TranscriptionResultProps) {
  const [view, setView] = useState<View>("conversa");
  const [copied, setCopied] = useState(false);

  if (status === "error") {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
        {error ?? "Ocorreu um erro inesperado."}
      </div>
    );
  }

  // Deduplicated speaker list in order of appearance
  const speakers = Array.from(new Set(utterances.map((u) => u.speaker)));

  async function handleCopy() {
    const content =
      view === "texto"
        ? text
        : utterances.map((u) => `[Speaker ${u.speaker}] ${u.text}`).join("\n\n");
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-1 flex-col gap-3">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div className="flex rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden text-xs">
            {(["conversa", "texto"] as View[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={`px-3 py-1.5 font-medium capitalize transition-colors ${
                  view === v
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "bg-white text-zinc-500 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          {/* Speaker legend */}
          {view === "conversa" && speakers.length > 0 && (
            <div className="flex items-center gap-2">
              {speakers.map((s) => {
                const c = SPEAKER_COLORS[s] ?? DEFAULT_COLOR;
                return (
                  <span
                    key={s}
                    className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${c.bg} ${c.text}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${c.label}`} />
                    Speaker {s}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-400">
            {wordCount(text).toLocaleString()} palavras
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-lg border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-zinc-100"
          >
            {copied ? "Copiado!" : "Copiar"}
          </button>
        </div>
      </div>

      {/* Conversation view */}
      {view === "conversa" && (
        <div className="flex-1 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950 min-h-[60vh]">
          <div className="flex flex-col gap-4">
            {utterances.map((u, i) => {
              const c = SPEAKER_COLORS[u.speaker] ?? DEFAULT_COLOR;
              const prevSpeaker = i > 0 ? utterances[i - 1].speaker : null;
              const showLabel = u.speaker !== prevSpeaker;
              return (
                <div key={i} className="flex flex-col gap-1">
                  {showLabel && (
                    <span className={`w-fit text-xs font-semibold ${c.text}`}>
                      Speaker {u.speaker}
                      <span className="ml-2 font-normal text-zinc-400">
                        {formatTime(u.start)}
                      </span>
                    </span>
                  )}
                  <div className={`rounded-lg px-3 py-2 text-sm leading-relaxed ${c.bg} ${c.text}`}>
                    {u.text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Plain text view */}
      {view === "texto" && (
        <textarea
          readOnly
          value={text}
          className="flex-1 min-h-[60vh] w-full resize-none rounded-xl border border-zinc-200 bg-white px-5 py-4 text-sm leading-relaxed text-zinc-800 outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
        />
      )}
    </div>
  );
}
