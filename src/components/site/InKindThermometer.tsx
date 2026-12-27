import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { IN_KIND } from "@/config";
import { money, share, shortDate } from "@/lib/format";
import { H2 } from "./ui";

const { goal, pledged, received, pledgeCount, categories, needs, asOf } = IN_KIND;

const percent = Math.round(share(pledged, goal));

/** One line about in-kind backing. Supporters are never named. */
export const PLEDGE_COUNT_TEXT = `${pledgeCount} in-kind pledges from Baltimore professionals and organizations`;

const TOTAL_LABEL = `In-kind support: ${money(pledged)} pledged of our ${money(goal)} goal, ${percent} percent. ${money(received)} delivered so far.`;

const width = (part: number, whole: number) => `${Math.min(share(part, whole), 100)}%`;

function Bar({
  value,
  max,
  label,
  className = "h-2",
}: {
  value: number;
  max: number;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
      aria-valuetext={label}
      className={`overflow-hidden rounded-full border border-gold/70 bg-ink ${className}`}
    >
      <div className="h-full bg-gold" style={{ width: width(value, max) }} />
    </div>
  );
}

const CENTER = 92;
const TOP = 40;
const BASE = 296;
const BULB = 326;
const yFor = (amount: number) => BASE - (Math.min(share(amount, goal), 100) / 100) * (BASE - TOP);
const TICKS = [0.25, 0.5, 0.75, 1].map((part) => part * goal);

function Tube() {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setFilled(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const top = yFor(pledged);
  const marker = yFor(received);
  return (
    // The dollar total is in the text beside this, so the bar gives only the percentage.
    <div
      ref={ref}
      role="progressbar"
      aria-label="In-kind support pledged"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.min(percent, 100)}
      aria-valuetext={`${percent} percent of goal`}
      className="mx-auto w-52 shrink-0"
    >
      <svg viewBox="0 0 200 368" className="block h-auto w-full" aria-hidden>
        <g className="fill-gold">
          <rect x={CENTER - 21} y={16} width={42} height={BULB - 16} rx={21} />
          <circle cx={CENTER} cy={BULB} r={36} />
        </g>
        <g fill="#0b0b0b">
          <rect x={CENTER - 18} y={19} width={36} height={BULB - 19} rx={18} />
          <circle cx={CENTER} cy={BULB} r={33} />
        </g>
        <g className="fill-gold">
          <circle cx={CENTER} cy={BULB} r={27} />
          <rect
            className="thermo-fill"
            data-filled={filled}
            x={CENTER - 12}
            y={top}
            width={24}
            height={BULB - top}
          />
        </g>
        {TICKS.map((amount) => (
          <g key={amount}>
            <line
              x1={CENTER + 21}
              x2={CENTER + 33}
              y1={yFor(amount)}
              y2={yFor(amount)}
              className="stroke-gold"
              strokeWidth={2}
            />
            <text
              x={CENTER + 40}
              y={yFor(amount) + 5}
              fontSize={15}
              className="fill-ink-foreground font-sans"
            >
              {`$${amount / 1000}K`}
            </text>
          </g>
        ))}
        <path
          d={`M${CENTER} ${marker - 8} l8 8 l-8 8 l-8 -8 z`}
          fill="#fff"
          stroke="#0b0b0b"
          strokeWidth={2}
        />
        <text
          x={CENTER - 28}
          y={marker - 18}
          fontSize={13}
          textAnchor="end"
          className="fill-ink-foreground font-sans"
        >
          <tspan x={CENTER - 28}>Delivered</tspan>
          <tspan x={CENTER - 28} dy={16}>
            {money(received)}
          </tspan>
        </text>
      </svg>
    </div>
  );
}

function Full() {
  return (
    <div>
      <H2 id="in-kind-h" onDark>
        In-kind support
      </H2>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-[13rem_1fr]">
        <Tube />
        <div>
          <p className="font-display text-4xl font-semibold text-gold md:text-5xl">
            {money(pledged)} pledged
          </p>
          <p className="mt-3 text-lg">of our {money(goal)} in-kind goal for 2027</p>
          <p className="mt-1 text-ink-muted">
            {percent}% of goal · {pledgeCount} pledges
          </p>
          <p className="mt-4 text-ink-muted">
            Delivered so far: {money(received)}. Most pledged support is scheduled for 2027
            workshops and programs.
          </p>
          <p className="mt-2 text-sm text-ink-muted">Updated {shortDate(asOf)}.</p>
          <ul className="mt-8 space-y-4">
            {categories.map((category) => {
              const text = `${money(category.pledged)} of ${money(category.goal)}`;
              return (
                <li key={category.name}>
                  <div className="mb-1.5 flex flex-wrap justify-between gap-x-4 text-sm">
                    <span>{category.name}</span>
                    <span className="text-ink-muted">{text}</span>
                  </div>
                  <Bar
                    value={category.pledged}
                    max={category.goal}
                    label={`${category.name}: ${text} pledged, ${Math.round(share(category.pledged, category.goal))} percent`}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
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
        <span className="font-display text-xl font-semibold text-gold">{money(pledged)}</span>{" "}
        in-kind support pledged toward our {money(goal)} 2027 goal
      </p>
      <Bar value={pledged} max={goal} label={TOTAL_LABEL} className="mt-3 h-3" />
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
export function InKindThermometer({ variant = "full" }: { variant?: "full" | "compact" }) {
  return variant === "compact" ? <Compact /> : <Full />;
}
