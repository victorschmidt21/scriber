import { aai } from "@/lib/assemblyai";

export const maxDuration = 30;

function isValidUrl(str: string): boolean {
  try {
    const url = new URL(str);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Converts Google Drive and OneDrive sharing links to direct download URLs.
 * Other URLs are returned unchanged.
 */
function toDirectDownloadUrl(inputUrl: string): string {
  // Google Drive: https://drive.google.com/file/d/{ID}/view?...
  const gdriveMatch = inputUrl.match(/drive\.google\.com\/file\/d\/([^/?]+)/);
  if (gdriveMatch) {
    return `https://drive.google.com/uc?export=download&id=${gdriveMatch[1]}`;
  }

  // OneDrive / SharePoint sharing links → OneDrive Shares API (works for public links)
  if (
    inputUrl.includes("1drv.ms") ||
    inputUrl.includes("onedrive.live.com") ||
    inputUrl.includes("sharepoint.com")
  ) {
    const encoded = Buffer.from(inputUrl)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
    return `https://api.onedrive.com/v1.0/shares/u!${encoded}/root/content`;
  }

  return inputUrl;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const languageCode = (formData.get("language") as string | null)?.trim() || null;
    const speakersRaw = formData.get("speakers") as string | null;
    const speakersExpected = speakersRaw ? parseInt(speakersRaw) : undefined;
    const url = formData.get("url") as string | null;

    if (!url || !isValidUrl(url)) {
      return Response.json(
        { error: "URL inválida. Deve começar com http:// ou https://." },
        { status: 400 }
      );
    }

    const audioUrl = toDirectDownloadUrl(url);

    const transcript = await aai.transcripts.submit({
      audio_url: audioUrl,
      speech_models: ["universal-3-pro", "universal-2"],
      speaker_labels: true,
      language_code: languageCode || undefined,
      language_detection: !languageCode || undefined,
      speakers_expected: speakersExpected,
    });

    return Response.json({ id: transcript.id });
  } catch (error: unknown) {
    console.error("Submit error:", error);
    const message =
      error instanceof Error ? error.message : "Ocorreu um erro inesperado.";
    return Response.json({ error: message }, { status: 500 });
  }
}
