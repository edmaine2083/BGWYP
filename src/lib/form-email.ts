import { WEB3FORMS_ACCESS_KEY } from "@/config";

/** Turns a saved form row into plain email fields: arrays joined, booleans as Yes/No, blanks dropped. */
export function emailFields(row: Record<string, unknown>) {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(row)) {
    if (Array.isArray(value)) out[key] = value.join(", ");
    else if (typeof value === "boolean") out[key] = value ? "Yes" : "No";
    else if (value != null && value !== "") out[key] = String(value);
  }
  return out;
}

export function web3formsReady(key: string = WEB3FORMS_ACCESS_KEY) {
  const k = key.trim();
  return k !== "" && k !== "PASTE_KEY_HERE";
}

/** Builds the Web3Forms message for one submission. Mail goes to the inbox the access key belongs to. */
export function buildNotification(table: string, title: string, row: Record<string, unknown>) {
  // Safety reports stay in our own database. The email only says that one came in.
  if (table === "safety_reports") {
    return {
      access_key: WEB3FORMS_ACCESS_KEY.trim(),
      subject: "[SAFETY – PRIORITY] New BGWYP safety report",
      from_name: "BGWYP website",
      message:
        "A safety report was sent through the website. Read it in Supabase: BGWYP Website project, Table Editor, safety_reports. Review it within 24 hours.",
      botcheck: "",
    };
  }
  const fields = emailFields(row);
  const label = title.trim() || table.replaceAll("_", " ");
  const mail: Record<string, string> = {
    ...fields,
    access_key: WEB3FORMS_ACCESS_KEY.trim(),
    subject: `New BGWYP sign-up: ${label}`,
    from_name:
      fields["full_name"] ||
      fields["guardian_name"] ||
      fields["contact_name"] ||
      fields["name"] ||
      "BGWYP website",
    form: label,
    botcheck: "",
  };
  const reply = fields["email"] || fields["guardian_email"] || fields["contact_email"];
  if (reply) mail["replyto"] = reply;
  return mail;
}

/**
 * Emails a submission to info@bgwyp.org from the visitor's browser.
 * Web3Forms only accepts browser calls on its free plan.
 * Returns true when Web3Forms accepts the message. Never throws.
 */
export async function sendNotification(
  table: string,
  title: string,
  row: Record<string, unknown>,
): Promise<boolean> {
  if (!web3formsReady()) return false;
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(buildNotification(table, title, row)),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean };
    if (res.ok && data.success === true) return true;
    console.error(`Form email failed (${res.status})`);
    return false;
  } catch (error) {
    console.error(error);
    return false;
  }
}
