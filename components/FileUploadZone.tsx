"use client";

import { useRef, useState } from "react";

const MAX_FILE_SIZE = 3 * 1024 * 1024 * 1024; // 3 GB
const ACCEPTED = ".flac,.mp3,.mp4,.mpeg,.mpga,.m4a,.ogg,.wav,.webm";

interface FileUploadZoneProps {
  file: File | null;
  onFile: (file: File) => void;
  onError: (msg: string) => void;
  error: string | null;
}

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function FileUploadZone({
  file,
  onFile,
  onError,
  error,
}: FileUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFile(f: File) {
    if (f.size > MAX_FILE_SIZE) {
      onError(
        `Arquivo muito grande (${formatSize(f.size)}). O limite é 3 GB. Use a opção de URL para arquivos maiores.`
      );
      return;
    }
    onFile(f);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
    e.target.value = "";
  }

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`cursor-pointer rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
          isDragging
            ? "border-zinc-500 bg-zinc-50 dark:bg-zinc-800"
            : error
            ? "border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-950"
            : "border-zinc-300 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-500"
        }`}
      >
        {file ? (
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
              {file.name}
            </span>
            <span className="text-xs text-zinc-500">{formatSize(file.size)}</span>
            <span className="mt-1 text-xs text-zinc-400">Clique para trocar o arquivo</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <svg
              className="h-8 w-8 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                Clique para enviar
              </span>{" "}
              ou arraste e solte
            </p>
            <p className="text-xs text-zinc-400">
              MP3, MP4, WAV, FLAC, M4A, OGG, WebM — máx. 3 GB
            </p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED}
          onChange={handleChange}
          className="hidden"
        />
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}
