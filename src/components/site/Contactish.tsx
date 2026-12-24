import { isPlaceholder } from "@/config";
import { T } from "./ui";

export function Contactish({ value }: { value: string; kind?: "mail" }) {
  if (isPlaceholder(value)) return <T>{value}</T>;
  return (
    <a className="font-semibold text-gold-deep underline" href={`mailto:${value}`}>
      {value}
    </a>
  );
}
