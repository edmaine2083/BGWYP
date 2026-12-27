import { CONTACT_PHONE, CONTACT_PHONE_HREF, MAILING_ADDRESS, isPlaceholder } from "@/config";
import { cn } from "@/lib/utils";
import { T } from "./ui";

export function Contactish({ value }: { value: string; kind?: "mail" }) {
  if (isPlaceholder(value)) return <T>{value}</T>;
  return (
    <a className="font-semibold text-gold-deep underline" href={`mailto:${value}`}>
      {value}
    </a>
  );
}

/** The mailing address on two lines. */
export function MailingAddress() {
  return (
    <>
      {MAILING_ADDRESS.street}
      <br />
      {MAILING_ADDRESS.city}, {MAILING_ADDRESS.state} {MAILING_ADDRESS.zip}
    </>
  );
}

export function PhoneLink({ className }: { className?: string }) {
  return (
    <a
      className={cn("whitespace-nowrap", className ?? "font-semibold text-gold-deep underline")}
      href={CONTACT_PHONE_HREF}
    >
      {CONTACT_PHONE}
    </a>
  );
}
