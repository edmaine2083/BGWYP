import { WORKSHOP_SEATS } from "@/content/workshops";
import { Card } from "@/components/site/ui";

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const WORKSHOP_TARGETS = [
  "25 youth register for the series.",
  "18 attend all three.",
  "Each leaves with a simple budget, a money goal, and a clear comparison of career paths.",
];

export function WorkshopTargets() {
  return (
    <Card className="mt-8 max-w-3xl">
      <p className="text-muted-foreground">
        Targets, not results, for three free Saturday workshops, February–March 2027 (
        {WORKSHOP_SEATS} seats each)
      </p>
      <Bullets items={WORKSHOP_TARGETS} />
    </Card>
  );
}

const COHORT_TARGETS = [
  "85% finish the Summer Accelerator.",
  "80% average attendance.",
  "90% complete a written college, trades or career plan.",
  "20-point average gain on our before-and-after money-skills check.",
  "15 youth earn Level-Up Mentor Certification.",
];

export function CohortTargets() {
  return (
    <Card className="h-full">
      <h3 className="text-xl text-gold-deep">First-cohort targets</h3>
      <p className="mt-1 text-sm text-muted-foreground">Year 1 targets, not results</p>
      <Bullets items={COHORT_TARGETS} />
    </Card>
  );
}

export function HowWeMeasure() {
  return (
    <Card className="h-full">
      <h3 className="text-xl text-gold-deep">How we&apos;ll measure it</h3>
      <p className="mt-4">
        Every participant takes a short check before and after the program. Mentors log 30-, 60- and
        90-day check-ins. We report results to partners each quarter and publish a year-end summary.
      </p>
    </Card>
  );
}
