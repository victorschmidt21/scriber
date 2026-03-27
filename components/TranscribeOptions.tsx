"use client";

const LANGUAGES = [
  { code: "", label: "Detectar automaticamente" },
  { code: "pt", label: "Português" },
  { code: "en_us", label: "Inglês (EUA)" },
  { code: "en_uk", label: "Inglês (Reino Unido)" },
  { code: "es", label: "Espanhol" },
  { code: "fr", label: "Francês" },
  { code: "de", label: "Alemão" },
  { code: "it", label: "Italiano" },
  { code: "ja", label: "Japonês" },
  { code: "ko", label: "Coreano" },
  { code: "zh", label: "Chinês" },
];

interface TranscribeOptionsProps {
  language: string;
  onLanguageChange: (l: string) => void;
  speakers: string;
  onSpeakersChange: (s: string) => void;
}

export default function TranscribeOptions({
  language,
  onLanguageChange,
  speakers,
  onSpeakersChange,
}: TranscribeOptionsProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <div className="flex-1">
        <label className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Idioma
        </label>
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-400"
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </div>
      <div className="w-full sm:w-40">
        <label className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Nº de speakers
        </label>
        <input
          type="number"
          value={speakers}
          onChange={(e) => onSpeakersChange(e.target.value)}
          min={1}
          max={10}
          placeholder="auto"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-400"
        />
        <p className="mt-1 text-xs text-zinc-400">Opcional — melhora a precisão</p>
      </div>
    </div>
  );
}
