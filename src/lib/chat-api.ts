import { CHAT_ENABLED, CONTACT_EMAIL, CONTACT_PHONE } from "@/config";
import { SAFETY_REPLY } from "@/lib/chat-copy";
import { type ChatFlag, countChatFlag } from "@/lib/chat-count";
import { systemPrompt } from "@/lib/chat-prompt";
import { BLOCKED_REPLY, checkMessage } from "@/lib/chat-safety";
import { allowChatMessage, clientIp } from "@/lib/form-guard";

export const CHAT_ERROR_REPLY = `Sorry, I am having trouble connecting right now. Please email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}.`;
export const CHAT_LIMIT_REPLY = "Please wait a few minutes and try again.";
export const CHAT_HOURLY_LIMIT_REPLY = `You've reached the chat limit for this hour. Please try again later, or email ${CONTACT_EMAIL}.`;
const CHAT_FALLBACK_REPLY = "I am here to help with BGWYP programs!";

const API_URL = "https://api.anthropic.com/v1/messages";
const API_VERSION = "2026-10-21";
const MODEL_NAME = "claude-haiku-5-5";
const MAX_CHARS = 500;
const MAX_HISTORY = 8;
const MAX_REPLY_TOKENS = 600;
const TIMEOUT_MS = 20_000;

/** Replies written by this site, not the AI. An exchange that ended in one is never sent as history. */
const FIXED_REPLIES = new Set([
  SAFETY_REPLY,
  BLOCKED_REPLY,
  CHAT_ERROR_REPLY,
  CHAT_LIMIT_REPLY,
  CHAT_HOURLY_LIMIT_REPLY,
  CHAT_FALLBACK_REPLY,
]);

type Turn = { role: "user" | "assistant"; content: string };

const apiKey = () => (CHAT_ENABLED ? process.env["ANTHROPIC_API_KEY"]?.trim() || "" : "");

const reply = (text: string, status = 200) => Response.json({ reply: text }, { status });

/** A fixed reply, counted in the daily totals by category only. */
async function flaggedReply(flag: ChatFlag) {
  await countChatFlag(flag);
  return reply(flag === "safety" ? SAFETY_REPLY : BLOCKED_REPLY);
}

function readTurn(item: unknown): Turn | null {
  if (!item || typeof item !== "object") return null;
  const { role, text } = item as { role?: unknown; text?: unknown };
  if ((role !== "user" && role !== "assistant") || typeof text !== "string") return null;
  const content = text.trim();
  return content ? { role, content } : null;
}

/**
 * History comes from the browser, so every turn is checked again. Only complete question-and-answer
 * pairs with nothing flagged are kept, so a flagged message is never sent to the AI later.
 */
function readHistory(value: unknown): Turn[] {
  if (!Array.isArray(value)) return [];
  const items = value.slice(-MAX_HISTORY).map(readTurn);
  const turns: Turn[] = [];
  for (let i = 0; i + 1 < items.length; i++) {
    const question = items[i];
    const answer = items[i + 1];
    if (question?.role !== "user" || answer?.role !== "assistant") continue;
    i++;
    if (FIXED_REPLIES.has(answer.content)) continue;
    if ([question, answer].some((turn) => checkMessage(turn.content) !== "ok")) continue;
    for (const turn of [question, answer]) {
      turns.push({ role: turn.role, content: turn.content.slice(0, MAX_CHARS) });
    }
  }
  return turns;
}

function stripRepeatedGreeting(text: string) {
  const parts = text.split(/\n\s*\n/);
  if (parts.length < 2) return text;
  const first = parts[0] ?? "";
  const isGreeting =
    /welcome/i.test(first) && /website assistant|bgwyp|building generational wealth/i.test(first);
  const rest = parts.slice(1).join("\n\n").trim();
  return isGreeting && rest ? rest : text;
}

/** Tells the browser only whether chat is available. */
export function handleChatStatus(): Response {
  return Response.json({ available: !!apiKey() }, { headers: { "Cache-Control": "no-store" } });
}

export async function handleChatPost(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  let body: { message?: unknown; history?: unknown } | null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message) return Response.json({ error: "Message is required" }, { status: 400 });

  // Safety comes first so that no limit, filter or outage can hide the crisis numbers.
  const check = checkMessage(message);
  if (check !== "ok") return flaggedReply(check);

  const key = apiKey();
  if (!key) return reply(CHAT_ERROR_REPLY, 503);

  const limit = allowChatMessage(clientIp(request));
  if (limit !== "ok") {
    return reply(limit === "hour" ? CHAT_HOURLY_LIMIT_REPLY : CHAT_LIMIT_REPLY, 429);
  }

  // Logs hold only a status and an error type. Provider error text can quote the visitor's message.
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
        "anthropic-version": API_VERSION,
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        max_tokens: MAX_REPLY_TOKENS,
        // On by default for this model. It would use up the short reply limit.
        thinking: { type: "disabled" },
        system: systemPrompt(),
        messages: [
          ...readHistory(body?.history),
          { role: "user", content: message.slice(0, MAX_CHARS) },
        ],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    const data = (await response.json()) as {
      content?: { type?: string; text?: string }[];
      stop_reason?: string;
      error?: { type?: string };
    };
    if (!response.ok || data.error) {
      console.error("Chat API error:", response.status, data.error?.type ?? "unknown");
      return reply(CHAT_ERROR_REPLY, 500);
    }
    if (data.stop_reason === "refusal") return flaggedReply("blocked");

    const text = (data.content ?? [])
      .filter((block) => block.type === "text")
      .map((block) => block.text ?? "")
      .join("")
      .trim();
    if (text === SAFETY_REPLY) return flaggedReply("safety");
    return reply(stripRepeatedGreeting(text) || CHAT_FALLBACK_REPLY);
  } catch (error) {
    console.error("Chat API error:", error instanceof Error ? error.name : "request failed");
    return reply(CHAT_ERROR_REPLY, 500);
  }
}
