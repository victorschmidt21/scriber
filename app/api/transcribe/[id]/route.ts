export interface UsageInfo {
  limit: number | null;
  remaining: number | null;
  reset: string | null;
}

function extractUsage(headers: Headers): UsageInfo {
  const n = (key: string) => {
    const v = headers.get(key);
    return v !== null ? Number(v) : null;
  };
  return {
    limit: n("x-ratelimit-limit"),
    remaining: n("x-ratelimit-remaining"),
    reset: headers.get("x-ratelimit-reset"),
  };
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  try {
    const res = await fetch(`https://api.assemblyai.com/v2/transcript/${id}`, {
      headers: { Authorization: process.env.ASSEMBLYAI_API_KEY! },
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return Response.json(
        { status: "error", error: body?.error ?? "Erro ao consultar transcrição." },
        { status: res.status }
      );
    }

    const transcript = await res.json();
    const usage = extractUsage(res.headers);

    if (transcript.status === "completed") {
      return Response.json({
        status: "completed",
        text: transcript.text ?? "",
        utterances: transcript.utterances ?? [],
        usage,
      });
    }

    if (transcript.status === "error") {
      return Response.json({
        status: "error",
        error: transcript.error ?? "Erro durante a transcrição.",
        usage,
      });
    }

    // queued or processing
    return Response.json({ status: transcript.status, usage });
  } catch (error: unknown) {
    console.error("Poll error:", error);
    const message =
      error instanceof Error ? error.message : "Erro ao consultar transcrição.";
    return Response.json({ status: "error", error: message }, { status: 500 });
  }
}
