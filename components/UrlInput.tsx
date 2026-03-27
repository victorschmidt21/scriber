"use client";

interface UrlInputProps {
  value: string;
  onChange: (v: string) => void;
  error: string | null;
}

export default function UrlInput({ value, onChange, error }: UrlInputProps) {
  function handleBlur() {
    if (value && !value.startsWith("http://") && !value.startsWith("https://")) {
      // Parent will surface this via the error prop on next submit; inline hint only
    }
  }

  return (
    <div>
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={handleBlur}
        placeholder="https://drive.google.com/file/d/… ou link direto"
        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors placeholder:text-zinc-400 dark:bg-zinc-900 dark:text-zinc-100 ${
          error
            ? "border-red-300 focus:border-red-400 dark:border-red-700"
            : "border-zinc-300 focus:border-zinc-500 dark:border-zinc-700 dark:focus:border-zinc-400"
        }`}
      />
      {error ? (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : (
        <p className="mt-2 text-xs text-zinc-400">
          Suporta links do Google Drive, OneDrive e links diretos para arquivos de áudio/vídeo.
          Ideal para arquivos maiores que 25 MB.
        </p>
      )}
    </div>
  );
}
