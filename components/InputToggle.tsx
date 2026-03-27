"use client";

type InputMode = "file" | "url";

interface InputToggleProps {
  mode: InputMode;
  onChange: (mode: InputMode) => void;
}

export default function InputToggle({ mode, onChange }: InputToggleProps) {
  return (
    <div className="flex rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden w-fit">
      <button
        type="button"
        onClick={() => onChange("file")}
        className={`px-5 py-2 text-sm font-medium transition-colors ${
          mode === "file"
            ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
            : "bg-white text-zinc-600 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        }`}
      >
        Enviar arquivo
      </button>
      <button
        type="button"
        onClick={() => onChange("url")}
        className={`px-5 py-2 text-sm font-medium transition-colors ${
          mode === "url"
            ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
            : "bg-white text-zinc-600 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        }`}
      >
        Usar URL
      </button>
    </div>
  );
}
