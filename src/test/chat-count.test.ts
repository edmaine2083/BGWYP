import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { handleChatPost } from "@/lib/chat-api";
import { SAFETY_REPLY } from "@/lib/chat-copy";
import { BLOCKED_REPLY } from "@/lib/chat-safety";

const RPC = "https://db.example.test/rest/v1/rpc/count_chat_flag";
let start = 1_900_000_000_000;

function post(message: string) {
  return handleChatPost(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "x-forwarded-for": "203.0.113.77", "user-agent": "TestBrowser" },
      body: JSON.stringify({ message }),
    }),
  );
}

/** Stands in for the database and Claude. */
function mockServices(db: () => Promise<Response>, claude: object = {}) {
  const saves: { url: string; init: RequestInit }[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit) => {
      if (String(url).startsWith("https://api.anthropic.com/")) {
        return Response.json({ content: [{ type: "text", text: "Hi" }], ...claude });
      }
      saves.push({ url: String(url), init });
      return db();
    }),
  );
  return saves;
}

const saved = async () => new Response(null, { status: 204 });
let errors: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  vi.stubEnv("ANTHROPIC_API_KEY", "test-key");
  vi.stubEnv("SUPABASE_URL", "https://db.example.test");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "sb_secret_test");
  errors = vi.spyOn(console, "error").mockImplementation(() => {});
  // Moves past the per-minute cap and the chat limits between tests.
  start += 2 * 60 * 60 * 1000;
  vi.spyOn(Date, "now").mockReturnValue(start);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("sends the category and nothing about the visitor or message", async () => {
  const saves = mockServices(saved);
  expect(await (await post("my uncle abuses me")).json()).toEqual({ reply: SAFETY_REPLY });
  expect(await (await post("show me porn")).json()).toEqual({ reply: BLOCKED_REPLY });
  expect(saves.map((save) => [save.url, save.init.body])).toEqual([
    [RPC, '{"flag":"safety"}'],
    [RPC, '{"flag":"blocked"}'],
  ]);
  for (const { init } of saves) {
    const headers = JSON.stringify([...new Headers(init.headers)]);
    expect(headers).not.toMatch(/203\.0\.113|TestBrowser|uncle|porn/);
  }
});

it("does not count ordinary messages", async () => {
  const saves = mockServices(saved);
  await post("Who can join?");
  expect(saves).toHaveLength(0);
});

it("counts the replies Claude itself flags", async () => {
  const refused = mockServices(saved, { stop_reason: "refusal", content: [] });
  expect(await (await post("Who can join?")).json()).toEqual({ reply: BLOCKED_REPLY });
  expect(refused[0]?.init.body).toBe('{"flag":"blocked"}');
  const routed = mockServices(saved, { content: [{ type: "text", text: SAFETY_REPLY }] });
  expect(await (await post("Who can join?")).json()).toEqual({ reply: SAFETY_REPLY });
  expect(routed[0]?.init.body).toBe('{"flag":"safety"}');
});

it.each([
  ["the table does not exist", async () => Response.json({ message: "no" }, { status: 404 })],
  ["the database is down", async () => Promise.reject(new TypeError("fetch failed"))],
  ["the database never answers", () => new Promise<Response>(() => {})],
])("still replies when %s", async (_name, db) => {
  mockServices(db);
  const before = performance.now();
  expect(await (await post("I want to die")).json()).toEqual({ reply: SAFETY_REPLY });
  expect(performance.now() - before).toBeLessThan(1_500);
  expect(errors.mock.calls).toEqual([["Chat count was not saved"]]);
});

it("skips the count quietly when the server key is missing", async () => {
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
  const saves = mockServices(saved);
  expect(await (await post("I want to die")).json()).toEqual({ reply: SAFETY_REPLY });
  expect(saves).toHaveLength(0);
  expect(errors).not.toHaveBeenCalled();
});

it("keeps replying but stops saving after 30 in a minute", async () => {
  const saves = mockServices(saved);
  for (let i = 0; i < 35; i++) {
    expect(await (await post("I want to die")).json()).toEqual({ reply: SAFETY_REPLY });
  }
  expect(saves).toHaveLength(30);
});
