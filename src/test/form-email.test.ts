import { afterEach, describe, expect, it, vi } from "vitest";
import { buildNotification, emailFields, sendNotification, web3formsReady } from "@/lib/form-email";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("form email", () => {
  it("formats fields for the email", () => {
    expect(emailFields({ a: ["x", "y"], b: true, c: false, d: "", e: null, f: 3 })).toEqual({
      a: "x, y",
      b: "Yes",
      c: "No",
      f: "3",
    });
  });

  it("builds a sign-up email with reply-to the submitter", () => {
    const mail = buildNotification("contact_messages", "Workshop sign-up", {
      name: "Test Parent",
      email: "parent@example.com",
      topic: "Workshop sign-up",
    });
    expect(mail["subject"]).toBe("New BGWYP sign-up: Workshop sign-up");
    expect(mail["from_name"]).toBe("Test Parent");
    expect(mail["replyto"]).toBe("parent@example.com");
    expect(mail["topic"]).toBe("Workshop sign-up");
    expect(mail["botcheck"]).toBe("");
  });

  it("marks safety reports as priority and leaves out the details", () => {
    const mail = buildNotification("safety_reports", "Send us a message", {
      name: "Test Parent",
      email: "parent@example.com",
      phone: "410-555-0100",
      message: "Private details",
    });
    expect(mail["subject"]).toContain("[SAFETY – PRIORITY]");
    expect(JSON.stringify(mail)).not.toMatch(/Test Parent|parent@example|555-0100|Private details/);
  });

  it("skips sending until a real key is set", () => {
    expect(web3formsReady("PASTE_KEY_HERE")).toBe(false);
    expect(web3formsReady("")).toBe(false);
    expect(web3formsReady("abc-123")).toBe(true);
  });

  it("returns true when Web3Forms accepts the message", async () => {
    const fetchMock = vi.fn(async () => Response.json({ success: true }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      sendNotification("contact_messages", "Contact", { name: "Test Parent", email: "parent@example.com" }),
    ).resolves.toBe(true);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://api.web3forms.com/submit");
  });

  it("returns false when Web3Forms rejects the message", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ success: false }, { status: 400 })),
    );

    await expect(
      sendNotification("contact_messages", "Contact", { name: "Test Parent" }),
    ).resolves.toBe(false);
  });

  it("returns false when the email request throws", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("network down");
      }),
    );

    await expect(
      sendNotification("contact_messages", "Contact", { name: "Test Parent" }),
    ).resolves.toBe(false);
  });
});
