import type { StandaloneMessage } from "./types";

export interface ChatCompletionRequest {
  readonly baseUrl: string;
  readonly apiKey: string;
  readonly modelId: string;
  readonly systemPrompt: string;
  readonly messages: readonly StandaloneMessage[];
  readonly signal?: AbortSignal;
}

function resolveChatEndpoint(baseUrl: string): string {
  const clean = baseUrl.trim().replace(/\/+$/, "");
  if (clean.endsWith("/chat/completions")) return clean;
  return `${clean}/chat/completions`;
}

export async function sendOpenAiChatCompletion(req: ChatCompletionRequest): Promise<string> {
  if (!req.baseUrl.trim()) {
    throw new Error("آدرس Base URL وارد نشده است. از تب ارائه‌دهندگان یک سرویس انتخاب یا وارد کنید.");
  }
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (req.apiKey.trim()) {
    headers.Authorization = `Bearer ${req.apiKey.trim()}`;
  }

  const payload = {
    model: req.modelId.trim() || "gpt-4o-mini",
    temperature: 0.7,
    messages: [
      { role: "system", content: req.systemPrompt },
      ...req.messages.slice(-16).map((m) => ({
        role: m.role,
        content: m.content,
      })),
    ],
  };

  const response = await fetch(resolveChatEndpoint(req.baseUrl), {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
    signal: req.signal,
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`خطای سرور (${response.status}): ${errText.slice(0, 220) || response.statusText}`);
  }

  const data = await response.json();
  const choices =
    typeof data === "object" && data !== null && "choices" in data && Array.isArray(data.choices) ? data.choices : [];
  const first = choices[0];
  const message = typeof first === "object" && first !== null && "message" in first ? first.message : undefined;
  const content =
    typeof message === "object" && message !== null && "content" in message && typeof message.content === "string"
      ? message.content
      : undefined;
  if (!content?.trim()) {
    throw new Error("پاسخی از مدل دریافت نشد.");
  }
  return content.trim();
}
