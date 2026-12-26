import { CONTACT_PHONE, CONTACT_PHONE_HREF, isPlaceholder } from "@/config";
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
