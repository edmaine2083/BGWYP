import { describe, expect, it } from "vitest";
import { buildNotification, emailFields, web3formsReady } from "@/lib/form-email";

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

  it("marks safety reports as priority", () => {
    expect(buildNotification("safety_reports", "Safety report", {})["subject"]).toContain(
      "[SAFETY – PRIORITY]",
    );
  });

  it("skips sending until a real key is set", () => {
    expect(web3formsReady("PASTE_KEY_HERE")).toBe(false);
    expect(web3formsReady("")).toBe(false);
    expect(web3formsReady("abc-123")).toBe(true);
  });
});
