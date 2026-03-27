export const maxDuration = 300; // 5 min para uploads grandes

export async function POST(request: Request) {
  if (!process.env.ASSEMBLYAI_API_KEY) {
    return Response.json({ error: "API key não configurada." }, { status: 500 });
  }

  try {
    // Stream the body directly to AssemblyAI — no buffering in Next.js
    const res = await fetch("https://api.assemblyai.com/v2/upload", {
      method: "POST",
      headers: {
        Authorization: process.env.ASSEMBLYAI_API_KEY,
        "Content-Type":
          request.headers.get("content-type") ?? "application/octet-stream",
      },
      body: request.body,
      // Required for Node.js fetch to stream a request body
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ...(({ duplex: "half" } as any)),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return Response.json(
        { error: (err as { error?: string }).error ?? "Erro ao enviar arquivo." },
        { status: res.status }
      );
    }

    const data = (await res.json()) as { upload_url: string };
    return Response.json({ url: data.upload_url });
  } catch (error) {
    console.error("Upload proxy error:", error);
    return Response.json({ error: "Erro ao enviar arquivo." }, { status: 500 });
  }
}
