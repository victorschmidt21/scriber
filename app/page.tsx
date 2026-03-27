"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import InputToggle from "@/components/InputToggle";
import FileUploadZone from "@/components/FileUploadZone";
import UrlInput from "@/components/UrlInput";
import TranscribeOptions from "@/components/TranscribeOptions";
import SubmitButton from "@/components/SubmitButton";
import TranscriptionResult, { type Utterance } from "@/components/TranscriptionResult";
import UsageStatus from "@/components/UsageStatus";
import type { UsageInfo } from "@/app/api/transcribe/[id]/route";

type InputMode = "file" | "url";
type Status = "idle" | "uploading" | "loading" | "success" | "error";
type Section = "upload" | "result";

/** Upload a file to /api/upload via XHR, reporting progress (0–100). */
function uploadFile(file: File, onProgress: (pct: number) => void): Promise<string> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status === 200) resolve(data.url);
        else reject(new Error(data.error ?? "Erro ao enviar arquivo."));
      } catch {
        reject(new Error("Resposta inválida do servidor."));
      }
    };
    xhr.onerror = () => reject(new Error("Erro de rede durante o upload."));
    xhr.open("POST", "/api/upload");
    xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");
    xhr.send(file);
  });
}

export default function Home() {
  const [section, setSection] = useState<Section>("upload");
  const [mode, setMode] = useState<InputMode>("file");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState<string | null>(null);
  const [language, setLanguage] = useState("");
  const [speakers, setSpeakers] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [transcriptId, setTranscriptId] = useState<string | null>(null);
  const [utterances, setUtterances] = useState<Utterance[]>([]);
  const [transcription, setTranscription] = useState("");
  const [apiError, setApiError] = useState<string | null>(null);
  const [usage, setUsage] = useState<UsageInfo | null>(null);

  const transcriptIdRef = useRef<string | null>(null);

  useEffect(() => {
    setFileError(null);
    setUrlError(null);
  }, [mode]);

  // Polling while status === "loading"
  useEffect(() => {
    if (status !== "loading" || !transcriptId) return;

    transcriptIdRef.current = transcriptId;

    const interval = setInterval(async () => {
      const id = transcriptIdRef.current;
      if (!id) return;

      try {
        const res = await fetch(`/api/transcribe/${id}`);
        const data = await res.json();

        if (data.usage) setUsage(data.usage);

        if (data.status === "completed") {
          setUtterances(data.utterances ?? []);
          setTranscription(data.text ?? "");
          setStatus("success");
          setSection("result");
        } else if (data.status === "error") {
          setApiError(data.error ?? "Erro durante a transcrição.");
          setStatus("error");
          setSection("result");
        }
      } catch {
        setApiError("Erro de rede ao verificar o status.");
        setStatus("error");
        setSection("result");
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [status, transcriptId]);

  async function submitTranscript(audioUrl: string) {
    const formData = new FormData();
    formData.set("url", audioUrl);
    if (language) formData.set("language", language);
    if (speakers.trim()) formData.set("speakers", speakers.trim());

    const res = await fetch("/api/transcribe", { method: "POST", body: formData });
    const data = await res.json();

    if (!res.ok) {
      setApiError(data.error ?? "Algo deu errado.");
      setStatus("error");
      setSection("result");
      return;
    }

    setTranscriptId(data.id);
    setStatus("loading");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (mode === "file" && !file) {
      setFileError("Selecione um arquivo.");
      return;
    }
    if (mode === "url") {
      if (!url.trim()) {
        setUrlError("Insira uma URL.");
        return;
      }
      if (!url.startsWith("http://") && !url.startsWith("https://")) {
        setUrlError("A URL deve começar com http:// ou https://.");
        return;
      }
    }

    setApiError(null);
    setTranscription("");
    setUtterances([]);
    setTranscriptId(null);
    setUploadProgress(0);

    try {
      if (mode === "file") {
        setStatus("uploading");
        const audioUrl = await uploadFile(file!, setUploadProgress);
        await submitTranscript(audioUrl);
      } else {
        setStatus("loading");
        await submitTranscript(url.trim());
      }
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Erro desconhecido.");
      setStatus("error");
      setSection("result");
    }
  }

  const busy = status === "uploading" || status === "loading";
  const hasResult = status === "success" || status === "error";

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Image
            src="/logo.png"
            alt="Scriber"
            width={150}
            height={10}
            className="invert dark:invert-0"
            priority
          />

          <div className="flex items-center gap-4">
            <div className="flex rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden">
              <button
                type="button"
                onClick={() => setSection("upload")}
                className={`px-4 py-1.5 text-sm font-medium transition-colors ${
                  section === "upload"
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "bg-white text-zinc-500 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                Upload
              </button>
              <button
                type="button"
                onClick={() => setSection("result")}
                disabled={!hasResult && !busy}
                className={`px-4 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  section === "result"
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "bg-white text-zinc-500 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                Resultado
                {busy && (
                  <span className="ml-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                )}
              </button>
            </div>

            {usage && <UsageStatus usage={usage} />}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex flex-1 flex-col">
        {section === "upload" && (
          <div className="mx-auto w-full max-w-2xl px-4 py-10">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <InputToggle mode={mode} onChange={setMode} />

                {mode === "file" ? (
                  <FileUploadZone
                    file={file}
                    onFile={(f) => {
                      setFile(f);
                      setFileError(null);
                    }}
                    onError={setFileError}
                    error={fileError}
                  />
                ) : (
                  <UrlInput
                    value={url}
                    onChange={(v) => {
                      setUrl(v);
                      setUrlError(null);
                    }}
                    error={urlError}
                  />
                )}

                <TranscribeOptions
                  language={language}
                  onLanguageChange={setLanguage}
                  speakers={speakers}
                  onSpeakersChange={setSpeakers}
                />

                <SubmitButton status={status === "idle" || status === "success" || status === "error" ? "idle" : status} uploadProgress={uploadProgress} />
              </form>
            </div>
          </div>
        )}

        {section === "result" && (
          <div className="flex flex-1 flex-col px-6 py-6">
            <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
              {busy ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 text-zinc-500">
                  <svg className="h-8 w-8 animate-spin text-zinc-400" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <p className="text-sm">
                    {status === "uploading"
                      ? `Enviando arquivo… ${uploadProgress}%`
                      : "Transcrevendo… isso pode levar alguns minutos."}
                  </p>
                </div>
              ) : (
                <TranscriptionResult
                  status={status}
                  utterances={utterances}
                  text={transcription}
                  error={apiError}
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
