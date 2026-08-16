import { createOpenAI } from "@ai-sdk/openai";
export const DEFAULT_MODEL = "gpt-4o-mini";

export function getChatModel(modelId: string | null) {
  const apiKey = process.env.OPEN_API_KEY;

  if (!apiKey) {
    throw new Error("OPEN_API_KEY is not set");
  }

  const provider = createOpenAI({ apiKey });
  return provider(modelId || DEFAULT_MODEL);
}

