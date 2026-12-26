export type ChatFlag = "safety" | "blocked";

const TIMEOUT_MS = 1_000;
const MINUTE_MS = 60_000;
/** Flagged messages have no visitor limit, so this keeps a flood of them from reaching the database. */
const MAX_PER_MINUTE = 30;
let saves: number[] = [];

/**
 * Adds one to today's total for a category. Sends the category and nothing else.
 * Never throws and never waits more than a second, so a reply cannot depend on it.
 */
export async function countChatFlag(flag: ChatFlag, now = Date.now()): Promise<void> {
  if (!process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) return;
  saves = saves.filter((time) => now - time < MINUTE_MS);
  if (saves.length >= MAX_PER_MINUTE) return;
  saves.push(now);

  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<void>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error("timeout"));
    }, TIMEOUT_MS);
  });
  try {
    await Promise.race([save(flag, controller.signal), timeout]);
  } catch {
    // Leaves out the category, so the log does not say what kind of message came in.
    console.error("Chat count was not saved");
  } finally {
    clearTimeout(timer);
  }
}

async function save(flag: ChatFlag, signal: AbortSignal) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin
    .rpc("count_chat_flag" as never, { flag } as never)
    .abortSignal(signal);
  if (error) throw new Error("not saved");
}
