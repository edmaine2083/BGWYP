import { Link } from "@tanstack/react-router";
import { IN_KIND } from "@/config";
import { money, shortDate } from "@/lib/format";
import { H2 } from "./ui";

const { pledged, received, pledgeCount, categories, needs, asOf } = IN_KIND;

/** One line about in-kind backing. Supporters are never named. */
export const PLEDGE_COUNT_TEXT = `${pledgeCount} in-kind pledges from Baltimore professionals and organizations`;

function Full() {
  return (
    <div>
      <H2 id="in-kind-h" onDark>
        In-kind support
      </H2>
      <p className="mt-8 font-display text-4xl font-semibold text-gold md:text-5xl">
        {money(pledged)} pledged
      </p>
      <p className="mt-3 text-lg">{pledgeCount} pledges of donated time, space and services</p>
      <p className="mt-4 text-ink-muted">
        Delivered so far: {money(received)}. Most pledged support is scheduled for 2027 workshops
        and programs.
      </p>
      <p className="mt-2 text-sm text-ink-muted">Updated {shortDate(asOf)}.</p>
      <ul className="mt-8 max-w-3xl divide-y divide-gold/40 border-y border-gold/40">
        {categories.map((category) => (
          <li key={category.name} className="flex flex-wrap justify-between gap-x-4 py-3">
            <span>{category.name}</span>
            <span className="text-ink-muted">{money(category.pledged)} pledged</span>
          </li>
        ))}
      </ul>
      <h3 className="mt-12 text-xl text-gold">What we still need</h3>
      <ul className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2">
        {needs.map((need) => (
          <li key={need} className="flex gap-3">
            <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold" />
            <span>{need}</span>
          </li>
        ))}
      </ul>
      <Link
        to="/partner"
        search={{ offer: "in-kind" }}
        hash="inquiry"
        className="btn btn-gold mt-8"
      >
        Offer in-kind support
      </Link>
      <p className="mt-6 max-w-3xl text-sm text-ink-muted">
        Values are good-faith estimates of donated time, space, services and goods from pledges, at
        market or standard volunteer rates. Support is counted as delivered once it is received.
        Donated volunteer time is not tax-deductible.
      </p>
    </div>
  );
}

function Compact() {
  return (
    <div className="rounded-xl border border-gold bg-ink p-5 text-left text-ink-foreground">
      <p>
        <span className="font-display text-xl font-semibold text-gold">{money(pledged)}</span> in
        donated time, space and services pledged
      </p>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
        <span className="text-ink-muted">{PLEDGE_COUNT_TEXT}</span>
        <Link to="/partner" hash="in-kind" className="font-semibold text-gold underline">
          See how
          <span className="sr-only"> in-kind support works</span>
        </Link>
      </div>
    </div>
  );
}

/** Every figure comes from IN_KIND in src/config.ts. */
export function InKindSupport({ variant = "full" }: { variant?: "full" | "compact" }) {
  return variant === "compact" ? <Compact /> : <Full />;
}
