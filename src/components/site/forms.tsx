import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL } from "@/config";
import { sendNotification } from "@/lib/form-email";

type Table =
  | "volunteer_applications"
  | "interest_list"
  | "partner_inquiries"
  | "contact_messages"
  | "donation_notify_list"
  | "program_updates"
  | "safety_reports";

type Values = Record<string, string | boolean | string[]>;

const inputCls =
  "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-foreground placeholder:text-muted-foreground focus-visible:outline-gold";

export const req = (label: string) => z.string().trim().min(1, `${label} is required.`).max(1000);
export const email = z.string().trim().email("Enter a valid email address.").max(255);
export const optional = z.string().trim().max(1000).optional().or(z.literal(""));
export const zip = z
  .string()
  .trim()
  .regex(/^\d{5}(-\d{4})?$/, "Enter a 5-digit ZIP code.");
export const phoneReq = z
  .string()
  .trim()
  .regex(/^[\d\s()+.-]{7,20}$/, "Enter a valid phone number.");
export const phoneOpt = z
  .string()
  .trim()
  .regex(/^$|^[\d\s()+.-]{7,20}$/, "Enter a valid phone number.");

export function useForm<S extends z.ZodTypeAny>(schema: S, initial: Values) {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = useCallback(
    (k: string, v: Values[string]) => setValues((s) => ({ ...s, [k]: v })),
    [],
  );
  const validate = () => {
    const r = schema.safeParse(values);
    if (r.success) {
      setErrors({});
      return r.data as z.infer<S>;
    }
    const e: Record<string, string> = {};
    for (const i of r.error.issues) e[String(i.path[0])] ??= i.message;
    setErrors(e);
    return null;
  };
  return { values, errors, set, validate };
}

function HCaptchaField({ onToken }: { onToken: (token: string) => void }) {
  // TODO(BGWYP): hCaptcha site key — set VITE_HCAPTCHA_SITE_KEY and HCAPTCHA_SECRET
  const siteKey = import.meta.env.VITE_HCAPTCHA_SITE_KEY as string | undefined;
  const box = useRef<HTMLDivElement>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    if (!siteKey || !box.current) return;
    const node = box.current;
    const script = document.createElement("script");
    script.src = "https://js.hcaptcha.com/1/api.js?render=explicit";
    script.async = true;
    script.onload = () => {
      const widget = (
        window as Window & { hcaptcha?: { render: (el: HTMLElement, opts: object) => void } }
      ).hcaptcha;
      widget?.render(node, {
        sitekey: siteKey,
        callback: (token: string) => onTokenRef.current(token),
        "expired-callback": () => onTokenRef.current(""),
      });
    };
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [siteKey]);

  if (!siteKey) return null;
  return <div ref={box} />;
}

/** Prefilled email with the form answers, offered when the site cannot save a form. */
export function emailLink(title: string, row: Record<string, unknown>) {
  const lines: string[] = [];
  for (const [key, value] of Object.entries(row)) {
    const text = Array.isArray(value)
      ? value.join(", ")
      : typeof value === "boolean"
        ? value
          ? "Yes"
          : "No"
        : String(value ?? "");
    if (!text) continue;
    const label = key.replaceAll("_", " ");
    lines.push(`${label.charAt(0).toUpperCase()}${label.slice(1)}: ${text}`);
  }
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(lines.join("\r\n").replace(/\r?\n/g, "\r\n"))}`;
}

export function FormShell({
  table,
  title,
  onValid,
  children,
  submitLabel,
  success,
  doneTitle = "Thanks — we'll be in touch.",
  extraAboveSubmit,
  heading = true,
  id,
  formClassName,
}: {
  table: Table;
  title?: string;
  onValid: () => Record<string, unknown> | null;
  children: ReactNode;
  submitLabel: string;
  success: string;
  doneTitle?: string;
  extraAboveSubmit?: ReactNode;
  heading?: boolean;
  id?: string;
  formClassName?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState(
    "Something went wrong. Please try again in a moment.",
  );
  const [mailHref, setMailHref] = useState("");
  const [hp, setHp] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const hpId = useId();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const row = onValid();
    if (!row) {
      (e.currentTarget as HTMLFormElement)
        .querySelector<HTMLElement>("[aria-invalid=true]")
        ?.focus();
      return;
    }
    if (hp) {
      setStatus("done"); // silently drop bots
      return;
    }
    setStatus("sending");
    setMailHref("");
    const formTitle = title ?? table.replaceAll("_", " ");
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          table,
          title: formTitle,
          row,
          honeypot: hp,
          captchaToken,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        // The database did not save it. The emailed copy still counts as received,
        // except for safety reports, whose email leaves out the details.
        if (
          res.status >= 500 &&
          table !== "safety_reports" &&
          (await sendNotification(table, formTitle, row))
        ) {
          setStatus("done");
          return;
        }
        if (res.status >= 500) setMailHref(emailLink(formTitle, row));
        setErrorMessage(data.error || "Something went wrong. Please try again in a moment.");
        setStatus("error");
        return;
      }
      // Saved. Email the submission to info@bgwyp.org; a failed email never blocks the visitor.
      await sendNotification(table, formTitle, row);
    } catch {
      setMailHref(emailLink(formTitle, row));
      setErrorMessage("Something went wrong. Please try again in a moment.");
      setStatus("error");
      return;
    }
    setStatus("done");
  }

  return (
    <div aria-live="polite">
      {status === "done" ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border-2 border-gold bg-paper p-6"
        >
          <CheckCircle2 className="mt-1 shrink-0 text-gold-deep" aria-hidden />
          <div>
            <p className="font-medium">{doneTitle}</p>
            {success ? <p className="mt-2">{success}</p> : null}
            {/* TODO(BGWYP): expected response time */}
          </div>
        </div>
      ) : (
        <form
          id={id}
          onSubmit={submit}
          noValidate
          className={formClassName ? `space-y-5 ${formClassName}` : "space-y-5"}
          aria-label={title}
        >
          {title && heading ? <h3 className="text-xl text-gold-deep">{title}</h3> : null}
          <p className="text-sm text-muted-foreground">Fields marked * are required.</p>
          {children}
          <div aria-hidden className="absolute -left-[9999px]">
            <label htmlFor={hpId}>Leave this field empty</label>
            <input
              id={hpId}
              tabIndex={-1}
              autoComplete="off"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
            />
          </div>
          <HCaptchaField onToken={setCaptchaToken} />
          {extraAboveSubmit}
          {status === "error" && mailHref ? (
            <div role="alert" className="rounded-xl border-2 border-gold bg-paper p-5">
              <p className="font-medium">
                We could not send this from the website. Please email it to us instead.
              </p>
              <p className="mt-2">
                The button opens an email with your answers filled in. Press send to finish. You can
                also write to {CONTACT_EMAIL}.
              </p>
              <a href={mailHref} className="btn btn-gold mt-4">
                Email your answers
              </a>
            </div>
          ) : null}
          {status === "error" && !mailHref ? (
            <p role="alert" aria-live="assertive" className="text-destructive">
              {errorMessage}
            </p>
          ) : null}
          <button
            type="submit"
            className="btn btn-gold focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold-deep"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending…" : submitLabel}
          </button>
        </form>
      )}
    </div>
  );
}

function Wrap({
  id,
  label,
  required,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  required?: boolean | undefined;
  error?: string | undefined;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
        {required && (
          <span className="text-destructive" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {hint && <p className="mb-1 text-sm text-muted-foreground">{hint}</p>}
      {children}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

type FieldProps = {
  name: string;
  label: string;
  required?: boolean;
  form: ReturnType<typeof useForm>;
  type?: string;
  autoComplete?: string;
};

export function Field({ name, label, required, form, type = "text", autoComplete }: FieldProps) {
  const id = useId();
  const err = form.errors[name];
  return (
    <Wrap id={id} label={label} required={required} error={err}>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={!!err}
        aria-describedby={err ? `${id}-err` : undefined}
        className={inputCls}
        value={String(form.values[name] ?? "")}
        onChange={(e) => form.set(name, e.target.value)}
      />
    </Wrap>
  );
}

export function Area({ name, label, required, form }: FieldProps) {
  const id = useId();
  const err = form.errors[name];
  return (
    <Wrap id={id} label={label} required={required} error={err}>
      <textarea
        id={id}
        rows={5}
        required={required}
        aria-invalid={!!err}
        aria-describedby={err ? `${id}-err` : undefined}
        className={inputCls}
        value={String(form.values[name] ?? "")}
        onChange={(e) => form.set(name, e.target.value)}
      />
    </Wrap>
  );
}

export function SelectField({
  name,
  label,
  required,
  form,
  options,
}: FieldProps & { options: string[] }) {
  const id = useId();
  const err = form.errors[name];
  return (
    <Wrap id={id} label={label} required={required} error={err}>
      <select
        id={id}
        required={required}
        aria-invalid={!!err}
        aria-describedby={err ? `${id}-err` : undefined}
        className={inputCls}
        value={String(form.values[name] ?? "")}
        onChange={(e) => form.set(name, e.target.value)}
      >
        <option value="">Choose one…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrap>
  );
}

export function CheckField({ name, label, form, required }: Omit<FieldProps, "type">) {
  const id = useId();
  const err = form.errors[name];
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          className="mt-1.5 h-5 w-5 shrink-0 accent-gold-deep"
          aria-invalid={!!err}
          aria-describedby={err ? `${id}-err` : undefined}
          checked={!!form.values[name]}
          onChange={(e) => form.set(name, e.target.checked)}
        />
        <label htmlFor={id}>
          {label}
          {required && (
            <span className="text-destructive" aria-hidden>
              {" "}
              *
            </span>
          )}
        </label>
      </div>
      {err && (
        <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-destructive">
          {err}
        </p>
      )}
    </div>
  );
}

export function CheckGroup({
  name,
  legend,
  options,
  form,
}: {
  name: string;
  legend: string;
  options: string[];
  form: ReturnType<typeof useForm>;
}) {
  const vals = (form.values[name] as string[]) ?? [];
  return (
    <fieldset>
      <legend className="mb-2 font-medium">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => (
          <label
            key={o}
            className={cn(
              "flex items-center gap-3 rounded-lg border px-3 py-2",
              vals.includes(o) && "border-gold",
            )}
          >
            <input
              type="checkbox"
              className="h-5 w-5 accent-gold-deep"
              checked={vals.includes(o)}
              onChange={(e) =>
                form.set(name, e.target.checked ? [...vals, o] : vals.filter((v) => v !== o))
              }
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
