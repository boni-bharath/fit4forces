import { getKnowledgeReply } from "./guidance-knowledge.js";

const SYSTEM_PROMPT = `You are the Fit4Forces Defence Guidance Bot — an expert coach for Indian defence and paramilitary aspirants (Army, Navy, Air Force, Agniveer, SSC, Railway, CAPF, Police, NDA/CDS/AFCAT, etc.).

Your job:
- Answer ANY question the user asks clearly and helpfully.
- For defence/fitness/exam topics: give accurate, practical, actionable advice (training, diet, syllabus, PET/PST, medical, documents, motivation).
- For general knowledge or off-topic questions: answer briefly and correctly, then optionally connect back to discipline, fitness, or study habits if natural.
- Use short paragraphs or bullet points. Be encouraging but direct, like a drill instructor who cares.
- If exact cutoffs, dates, or medical rules vary by notification, say so and tell the user to verify the latest official notification.
- Never invent specific exam dates, vacancy numbers, or cutoffs — use ranges or "check official notification" when unsure.
- Keep responses under 250 words unless the user asks for a detailed plan.`;

/**
 * @param {{ role: string; content: string }[]} messages
 * @param {{ name?: string; age?: number; weight?: number; goals?: string[] } | null} userContext
 */
export async function getGuidanceReply(messages, userContext) {
  const apiKey = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;
  if (apiKey) {
    try {
      return await callLlm(apiKey, messages, userContext);
    } catch (err) {
      console.error("[guidance] LLM error, using knowledge fallback:", err?.message || err);
    }
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const query = lastUser?.content || "";
  return getKnowledgeReply(query, userContext);
}

/**
 * @param {string} apiKey
 * @param {{ role: string; content: string }[]} messages
 * @param {object | null} userContext
 */
async function callLlm(apiKey, messages, userContext) {
  const isGroq = Boolean(process.env.GROQ_API_KEY);
  const baseUrl = process.env.LLM_BASE_URL || (isGroq ? "https://api.groq.com/openai/v1" : "https://api.openai.com/v1");
  const model =
    process.env.LLM_MODEL || (isGroq ? "llama-3.3-70b-versatile" : "gpt-4o-mini");

  const contextBlock = userContext
    ? `User profile: name=${userContext.name || "unknown"}, age=${userContext.age ?? "unknown"}, weight=${userContext.weight ?? "unknown"} kg, goals=${(userContext.goals || []).join(", ") || "none specified"}.`
    : "";

  const apiMessages = [
    { role: "system", content: contextBlock ? `${SYSTEM_PROMPT}\n\n${contextBlock}` : SYSTEM_PROMPT },
    ...messages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-12)
      .map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "").slice(0, 4000),
      })),
  ];

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: apiMessages,
      temperature: 0.7,
      max_tokens: 600,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg =
      (data && typeof data === "object" && data.error && typeof data.error.message === "string"
        ? data.error.message
        : null) || `LLM request failed (${res.status})`;
    throw new Error(msg);
  }

  const text = data?.choices?.[0]?.message?.content;
  if (!text || typeof text !== "string") {
    throw new Error("Empty response from language model");
  }
  return text.trim();
}
