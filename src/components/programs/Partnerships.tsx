import { Check, ChevronDown } from "lucide-react";
import { ORG_IDS, ANNUAL_CAP } from "@/config";
import { money } from "@/lib/format";
import { Card, H2, Section } from "@/components/site/ui";

const LEVELS = [
  {
    amount: "$25,000",
    name: "Presenting Partner",
    badge: "Only one available",
    featured: true,
    bestFor: "Best for: Banks, health systems, and major employers.",
    choose: null as string[] | null,
    brand: [
      "“BGWYP, presented by [your company]” on all program materials for the year",
      "Top logo on our website, social media, emails, and print",
      "Press release, plus video spotlight on our website and social media",
    ],
    engage: [
      "Your screened, trained team leads money-skills sessions",
      "Remarks at orientation and graduation",
      "A site visit",
    ],
    impact: [
      "Your name on every participant's workbook and certificate",
      "Quarterly updates and a year-end report",
      "Founding Partner recognition",
    ],
  },
  {
    amount: "$15,000",
    name: "Pillar Partner",
    badge: "Up to three: one per pillar",
    featured: false,
    bestFor: "Best for: Organizations that want one area of focus.",
    choose: ["Financial Literacy", "Career and Mentorship", "Summer Accelerator"],
    brand: [
      "Your name on your pillar for the year: “Financial Literacy, supported by [Your Company]”",
      "Logo on our website, social media, emails, and program materials",
      "Named in our press releases",
    ],
    engage: [
      "Your screened, trained team leads career or money sessions",
      "Annual briefing with our leadership",
      "A site visit",
    ],
    impact: ["Pillar report: attendance, milestones, and photos", "Quarterly updates"],
  },
  {
    amount: "$7,500",
    name: "Stage Partner",
    badge: "Up to four: one per age stage",
    featured: false,
    bestFor: "Best for: Businesses backing one group, summer through spring.",
    choose: [
      "Foundations (grades 6–8)",
      "Exploration (grades 9–10)",
      "Mastery (grades 11–12)",
      "Transition-Age (ages 18–24)",
    ],
    brand: [
      "Your name on your stage's materials for the year",
      "Logo on our website and social media",
    ],
    engage: ["Host a supervised sector shadow day at your workplace", "Progress updates all year"],
    impact: ["Summary of what your group completed", "Year-end report"],
  },
  {
    amount: "$5,000",
    name: "Mentor Circle Partner",
    badge: "Open until the yearly limit is reached",
    featured: false,
    bestFor: "Best for: Law, accounting, real estate, and finance firms.",
    choose: null,
    brand: ["Your name on mentor training materials", "Logo on our website and social media"],
    engage: ["Your screened, trained employees become mentors", "Graduation invitation"],
    impact: ["Helps fund mentor recruitment, screening, and training", "Mentoring summary"],
  },
  {
    amount: "$2,500",
    name: "Program Supporter",
    badge: "Open until the yearly limit is reached",
    featured: false,
    bestFor: "Best for: Businesses helping cover the basics.",
    choose: null,
    brand: ["Your name on our sponsor page and in emails", "Social media thank-you post"],
    engage: ["Volunteer roles for your screened, trained team", "Graduation invitation"],
    impact: ["Helps cover workbooks and materials for about 15 students", "Year-end report"],
  },
  {
    amount: "$1,000",
    name: "Neighborhood Partner",
    badge: "Open until the yearly limit is reached",
    featured: false,
    bestFor: "Best for: Local shops, restaurants, and neighborhood businesses.",
    choose: null,
    brand: [
      "Your name on our sponsor page",
      "Social media thank-you post",
      "“Proud Partner” window sign",
    ],
    engage: ["Graduation invitation"],
    impact: ["Helps cover meals and transportation for about 4 students", "Year-end summary"],
  },
] as const;

const INFO = [
  {
    title: "Multi-year partners",
    text: "Commit for two years at any level to earn Founding Partner recognition and lock in your year-two rate.",
  },
  {
    title: "Working with our students",
    text: "Employees who mentor, lead sessions, or host shadow days first complete fingerprint, FBI, and sex-offender registry checks and orientation. This can take a few weeks.",
  },
  {
    title: "What we'll report back",
    text: "Photos (with family consent), attendance, and progress on first-year goals: budgets, resumes, FAFSA tasks, and career plans.",
  },
  {
    title: "Other ways to give",
    text: "Personal and monthly gifts, employer matching, foundation grants, in-kind support (space, printing, catering, technology, services), and endowment gifts.",
  },
] as const;

function BenefitList({ items, dark }: { items: readonly string[]; dark?: boolean }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm">
          <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
          <span className={dark ? "text-ink-foreground" : undefined}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function LevelCard({ level }: { level: (typeof LEVELS)[number] }) {
  const dark = level.featured;
  return (
    <Card className={dark ? "border-gold bg-ink text-ink-foreground" : "border-gold/30"}>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <span>
            <span
              className={`block font-display text-2xl ${dark ? "text-gold" : "text-gold-deep"}`}
            >
              {level.amount} {level.name}
            </span>
            <span className={`mt-2 block ${dark ? "text-ink-muted" : ""}`}>{level.bestFor}</span>
          </span>
          <ChevronDown
            aria-hidden
            className={`size-6 shrink-0 transition-transform group-open:rotate-180 ${dark ? "text-gold" : "text-gold-deep"}`}
          />
        </summary>
        <p className="mt-4">
          <span
            className={`inline-block rounded-full border border-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide ${dark ? "text-gold" : "text-gold-deep"}`}
          >
            {level.badge}
          </span>
        </p>
        {level.choose ? (
          <div className="mt-4">
            <p className={`font-semibold ${dark ? "text-gold" : "text-gold-deep"}`}>Choose one:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {level.choose.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className={`text-base ${dark ? "text-gold" : "text-gold-deep"}`}>Visibility</h3>
            <BenefitList items={level.brand} dark={dark} />
          </div>
          <div>
            <h3 className={`text-base ${dark ? "text-gold" : "text-gold-deep"}`}>Engagement</h3>
            <BenefitList items={level.engage} dark={dark} />
          </div>
          <div>
            <h3 className={`text-base ${dark ? "text-gold" : "text-gold-deep"}`}>Impact</h3>
            <BenefitList items={level.impact} dark={dark} />
          </div>
        </div>
      </details>
    </Card>
  );
}

export function Partnerships() {
  return (
    <Section labelledBy="partnerships">
      <H2 id="partnerships">Year-Round Program Partnerships</H2>
      <p className="mt-4 max-w-4xl text-lg">
        Partnerships support the whole program year-round, not a single event. They work alongside
        grants, personal gifts, and our future endowment.
      </p>

      <p className="mt-4 max-w-4xl text-lg font-semibold">
        BGWYP will take in no more than {money(ANNUAL_CAP)} a year. That total covers partnerships,
        grants, personal gifts and the value of donated goods combined. Donated time and use of
        space are not part of it. Once we reach that amount, partnerships close.
      </p>

      <div className="mt-8 space-y-6">
        {LEVELS.map((level) => (
          <LevelCard key={level.name} level={level} />
        ))}
      </div>

      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {INFO.map((box) => (
          <li key={box.title}>
            <Card className="h-full">
              <h3 className="text-xl text-gold-deep">{box.title}</h3>
              <p className="mt-3">{box.text}</p>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-10 rounded-xl bg-gold px-6 py-8 text-ink">
        <p className="text-lg font-semibold">
          Email us to set up a 15-minute call, or to talk about a two-year partnership.
        </p>
        <a
          href="mailto:ejshepard@bgwyp.org?subject=BGWYP%20Partnership"
          className="btn mt-5 inline-flex bg-ink text-gold hover:bg-ink/90"
        >
          Email Edward
        </a>
        <p className="mt-4">
          Edward J. Shepard, Founder &amp; Executive Director · ejshepard@bgwyp.org
        </p>
      </div>

      <div className="mt-6 space-y-3 text-sm text-muted-foreground">
        <p>
          <span className="font-semibold">How partnerships work.</span> Partnerships open once
          BGWYP&apos;s Maryland charitable registration is complete. Agreements are signed and
          payments are made after that date. Funds are unrestricted operating support unless a
          written agreement says otherwise.
        </p>
        <p>
          <span className="font-semibold">Tax note.</span> Building Generational Wealth Youth
          Program, Inc. is a Maryland nonprofit corporation; its federal 501(c)(3) application is
          pending, and deductibility depends on IRS approval. For any payment over $75 that includes
          benefits, we&apos;ll send a written statement of their value, which may reduce the
          deductible amount. Please consult your tax advisor. {ORG_IDS}.
        </p>
      </div>
    </Section>
  );
}
