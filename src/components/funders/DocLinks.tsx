import { FileText } from "lucide-react";
import { DOWNLOADS } from "@/config";
import { docHref } from "@/lib/public-docs";

/** Lists only the PDFs that are in public/docs/, so no link points to a missing file. */
export function Downloads() {
  const ready = DOWNLOADS.flatMap(({ label, file }) => {
    const href = docHref(file);
    return href ? [{ label, href }] : [];
  });
  if (ready.length === 0) return null;
  return (
    <div className="mt-8">
      <h3 className="text-xl text-gold-deep">Downloads</h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {ready.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-deep"
            >
              <FileText aria-hidden className="size-4" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
