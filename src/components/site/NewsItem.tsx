import type { NewsEntry } from "@/content/news";
import { Card, T } from "./ui";

export function NewsItem({ entry }: { entry: NewsEntry }) {
  return (
    <Card>
      <article>
        <p className="text-sm font-semibold text-gold-deep">
          <time dateTime={entry.dateTime}>
            <T>{entry.date}</T>
          </time>
        </p>
        <h2 className="mt-2 text-xl normal-case tracking-normal">{entry.headline}</h2>
        <p className="mt-3">{entry.summary}</p>
        {entry.link ? (
          <a
            href={entry.link.href}
            className="mt-4 inline-block font-semibold text-gold-deep underline"
          >
            {entry.link.label}
          </a>
        ) : null}
      </article>
    </Card>
  );
}
