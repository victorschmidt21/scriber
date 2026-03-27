import { AssemblyAI } from "assemblyai";

if (!process.env.ASSEMBLYAI_API_KEY) {
  throw new Error("Missing environment variable: ASSEMBLYAI_API_KEY");
}

export const aai = new AssemblyAI({ apiKey: process.env.ASSEMBLYAI_API_KEY });
