"use client";

interface SubmitButtonProps {
  status: "idle" | "uploading" | "loading";
  uploadProgress: number;
}

export default function SubmitButton({ status, uploadProgress }: SubmitButtonProps) {
  const busy = status === "uploading" || status === "loading";

  return (
    <button
      type="submit"
      disabled={busy}
      className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-80 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
    >
      {/* Upload progress bar */}
      {status === "uploading" && (
        <span
          className="absolute inset-y-0 left-0 bg-white/20 transition-all duration-300"
          style={{ width: `${uploadProgress}%` }}
        />
      )}

      {status === "uploading" ? (
        <>
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="relative">Enviando arquivo… {uploadProgress}%</span>
        </>
      ) : status === "loading" ? (
        <>
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Transcrevendo…
        </>
      ) : (
        "Transcrever"
      )}
    </button>
  );
}
