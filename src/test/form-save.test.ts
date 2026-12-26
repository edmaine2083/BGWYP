import { beforeEach, describe, expect, it, vi } from "vitest";

const insert = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: (table: string) => ({ insert: (row: unknown) => insert(table, row) }) },
}));

import { Route } from "@/routes/api/forms";

type Handler = (context: { request: Request }) => Promise<Response>;
const post = (Route.options as unknown as { server: { handlers: { POST: Handler } } }).server
  .handlers.POST;

const person = { email: "test@example.com", phone: "" };
const ROWS: Record<string, Record<string, unknown>> = {
  contact_messages: { ...person, name: "Test", topic: "General", message: "Hello" },
  safety_reports: { ...person, name: "Test", message: "Hello" },
  donation_notify_list: { email: person.email, sponsor_interest: true },
  partner_inquiries: {
    ...person,
    organization: "Test Org",
    contact_name: "Test",
    title: "",
    partner_type: "Employer",
    offers: ["In-kind goods or services"],
    sponsorship_level: "",
    message: "",
    wants_template: false,
  },
  program_updates: {
    email: person.email,
    audience: "Parent or guardian",
    list_name: "program updates",
  },
  interest_list: {
    ...person,
    guardian_name: "Test",
    zip: "21201",
    age_range: "14–15",
    program_interest: "Not sure yet",
    self_signup: false,
    heard_from: "",
  },
  volunteer_applications: {
    ...person,
    full_name: "Test",
    zip: "21201",
    help_type: "Mentor",
    availability: "Saturdays",
    motivation: "To help",
    acknowledged: true,
  },
};

function submit(table: string, ip: string) {
  return post({
    request: new Request("http://localhost/api/forms", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify({ table, title: table, row: ROWS[table], honeypot: "" }),
    }),
  });
}

beforeEach(() => insert.mockReset());

describe("POST /api/forms", () => {
  it.each(Object.keys(ROWS))("inserts %s into its own table", async (table) => {
    insert.mockResolvedValue({ error: null });
    const response = await submit(table, `203.0.113.${Object.keys(ROWS).indexOf(table) + 20}`);
    expect(await response.json()).toEqual({ ok: true, stored: true });
    expect(insert).toHaveBeenCalledExactlyOnceWith(table, ROWS[table]);
  });

  it("reports a failed save as a server error", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    insert.mockResolvedValue({ error: { message: "row-level security" } });
    expect((await submit("contact_messages", "203.0.113.40")).status).toBe(502);
  });
});
