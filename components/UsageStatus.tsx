"use client";

import type { UsageInfo } from "@/app/api/transcribe/[id]/route";

interface UsageStatusProps {
  usage: UsageInfo;
}

export default function UsageStatus({ usage }: UsageStatusProps) {
  const { limit, remaining } = usage;

  if (limit === null || remaining === null) return null;

  const used = limit - remaining;
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const barColor =
    pct >= 90 ? "bg-red-500" : pct >= 60 ? "bg-amber-500" : "bg-emerald-500";

  return (
    <div className="flex flex-col gap-1 min-w-36">
      <div className="flex items-center justify-between text-xs">
        <span className="text-zinc-500 dark:text-zinc-400">Concorrência</span>
        <span className="font-medium text-zinc-700 dark:text-zinc-300">
          {remaining}/{limit}
          <span className="ml-1 font-normal text-zinc-400">disponíveis</span>
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700">
        <div
          className={`h-1.5 rounded-full transition-all ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
