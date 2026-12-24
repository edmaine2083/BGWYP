import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { allowSubmission, clientIp, omitMissingColumn } from "@/lib/form-guard";
import { parsePublicForm, type FormTable } from "@/lib/public-form";

export const Route = createFileRoute("/api/forms")({
  server: {
    handlers: {
      POST: ({ request }) => submitPublicForm(request),
    },
  },
});

async function captchaOk(token: unknown) {
  // TODO(BGWYP): hCaptcha secret — set HCAPTCHA_SECRET and VITE_HCAPTCHA_SITE_KEY
  const secret = process.env.HCAPTCHA_SECRET?.trim();
  if (!secret) return true;
  if (typeof token !== "string" || !token) return false;
  const body = new URLSearchParams({ secret, response: token });
  const res = await fetch("https://hcaptcha.com/siteverify", { method: "POST", body });
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

async function submitPublicForm(request: Request) {
  if (!allowSubmission(clientIp(request))) {
    return Response.json(
      { error: "Too many submissions. Please wait and try again." },
      { status: 429 },
    );
  }

  let payload: {
    table?: unknown;
    title?: unknown;
    row?: unknown;
    honeypot?: unknown;
    captchaToken?: unknown;
  };
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return Response.json({ error: "Check the form and try again." }, { status: 400 });
  }

  if (typeof payload.honeypot === "string" && payload.honeypot.trim()) {
    return Response.json({ ok: true });
  }
  if (!(await captchaOk(payload.captchaToken))) {
    return Response.json({ error: "Please complete the captcha and try again." }, { status: 400 });
  }

  const parsed = parsePublicForm(String(payload.table ?? ""), payload.row);
  if (!parsed.ok) return Response.json({ error: parsed.error }, { status: 400 });

  const stored = await storeRow(parsed.table, parsed.row);
  // The browser emails the submission to info@bgwyp.org after this returns (see src/lib/form-email.ts).

  if (!stored) {
    return Response.json(
      { error: "Something went wrong. Please try again in a moment." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true, stored: true });
}

async function storeRow(table: FormTable, row: Record<string, unknown>) {
  let payload = { ...row };
  try {
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const { error } = await supabase.from(table).insert(payload as never);
      if (!error) return true;
      const next = omitMissingColumn(payload, error.message);
      if (!next) {
        console.error(error.message);
        return false;
      }
      payload = next;
    }
    return false;
  } catch (error) {
    console.error(error);
    return false;
  }
}
