export type GuidanceMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatResponse = {
  reply: string;
  source?: "ai" | "knowledge";
};

function getErrorMessage(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  if (!("error" in data)) return null;
  const error = (data as { error?: unknown }).error;
  return typeof error === "string" ? error : null;
}

export async function sendGuidanceMessage(messages: GuidanceMessage[]): Promise<ChatResponse> {
  const res = await fetch("/api/guidance/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ messages }),
  });

  const data: unknown = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(getErrorMessage(data) || "Could not reach guidance service");
  }

  const parsed = data as ChatResponse;
  if (!parsed.reply || typeof parsed.reply !== "string") {
    throw new Error("Invalid response from guidance service");
  }
  return parsed;
}
