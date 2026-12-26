import { Check } from "lucide-react";
import { DOWNLOADS, FUNDING, ORG_IDS } from "@/config";
import { Card, H2, Section } from "@/components/site/ui";
import { money } from "@/lib/format";
import { docHref } from "@/lib/public-docs";

const LEVELS = [
  {
    amount: "$25,000",
    name: "Presenting Partner",
    badge: "Only one available",
    featured: true,
    bestFor:
      "Best for: Banks, health systems, and major employers that want to lead BGWYP's first full year.",
    choose: null as string[] | null,
    brand: [
      "“BGWYP, presented by [your company]” on all program materials for the year",
      "Top logo placement on our website, social media, emails, and printed materials",
      "Press release announcing your partnership",
      "Video spotlight on our website and social media",
    ],
    engage: [
      "Your team leads money-skills sessions during the program year (screened and trained)",
      "Welcome remarks at cohort orientation and graduation",
      "A site visit to see the program in action",
    ],
    impact: [
      "Your name on every participant's workbook and certificate",
      "Quarterly impact updates and a year-end impact report",
      "Recognized as a Founding Partner",
    ],
  },
  {
    amount: "$15,000",
    name: "Pillar Partner",
    badge: "Three available: one per pillar",
    featured: false,
    bestFor: "Best for: Organizations that want to own one part of the program all year.",
    choose: [
      "Financial Literacy: budgeting, credit, saving, investing",
      "Career and Mentorship: college, skilled trades, careers, mentors",
      "Summer Accelerator: eight-week summer launch",
    ],
    brand: [
      "Your name on your pillar for the year: “Financial Literacy, supported by [Your Company]”",
      "Logo on our website, social media, emails, and program materials",
      "Named in our press releases",
    ],
    engage: [
      "Your employees lead career or money sessions in your pillar (screened and trained)",
      "Annual partner briefing with BGWYP leadership",
      "A site visit to see your pillar at work",
    ],
    impact: [
      "Pillar impact report: attendance, milestones, and photos",
      "Quarterly impact updates",
    ],
  },
  {
    amount: "$7,500",
    name: "Stage Partner",
    badge: "Four available: one per age stage",
    featured: false,
    bestFor:
      "Best for: Businesses that want to back one group of young people from summer through spring.",
    choose: [
      "Foundations (grades 6–8): first budgets and money habits",
      "Exploration (grades 9–10): resumes and career exposure",
      "Mastery (grades 11–12): college, FAFSA, and job plans",
      "Transition-Age (ages 18–24): independent budgets, wages, credit",
    ],
    brand: [
      "Your name on your stage's materials for the year",
      "Logo on our website and social media",
    ],
    engage: [
      "Host a sector shadow day for your stage at your workplace (supervised)",
      "Progress updates on your stage through the year",
    ],
    impact: ["Stage impact summary: what your group completed", "Year-end impact report"],
  },
  {
    amount: "$5,000",
    name: "Mentor Circle Partner",
    badge: "open to any number of partners",
    featured: false,
    bestFor:
      "Best for: Professional firms (law, accounting, real estate, finance) whose people want to mentor.",
    choose: null,
    brand: ["Your name on our mentor training materials", "Logo on our website and social media"],
    engage: [
      "Your employees join the BGWYP mentor corps (screened and trained)",
      "Invitation to cohort graduation",
    ],
    impact: [
      "Helps fund mentor recruitment, screening, and training for the year",
      "Mentoring impact summary",
    ],
  },
  {
    amount: "$2,500",
    name: "Program Supporter",
    badge: "open to any number of partners",
    featured: false,
    bestFor: "Best for: Businesses that want to help cover the basics students need all year.",
    choose: null,
    brand: [
      "Your name on our website sponsor page and in our emails",
      "Thank-you post on our social media",
    ],
    engage: [
      "Volunteer opportunities for your team (screened and trained)",
      "Invitation to cohort graduation",
    ],
    impact: ["Helps cover workbooks and materials for about 15 students", "Year-end impact report"],
  },
  {
    amount: "$1,000",
    name: "Neighborhood Partner",
    badge: "open to any number of partners",
    featured: false,
    bestFor: "Best for: Local shops, restaurants, and neighborhood businesses.",
    choose: null,
    brand: [
      "Your name on our website sponsor page",
      "Thank-you post on our social media",
      "“Proud Partner” window sign for your business",
    ],
    engage: ["Invitation to cohort graduation"],
    impact: [
      "Helps cover meals and transportation for about 4 students",
      "Year-end impact summary",
    ],
  },
] as const;

const INFO = [
  {
    title: "Multi-year partners",
    text: "Commit for two years at any level to earn Founding Partner recognition and lock in your rate for year two.",
  },
  {
    title: "Working with our students",
    text: "Employees who mentor, lead sessions, or host shadow days first complete fingerprint, FBI, and sex-offender registry checks and orientation, which can take a few weeks. Please sign agreements well ahead of planned sessions or shadow days.",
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

const OUTCOMES = [
  `${money(FUNDING.perYouth)} covers one young person for the full program year.`,
  "$2,500 helps cover workbooks and materials for about 15 students.",
  "$1,000 helps cover meals and transportation for about 4 students.",
];

const levelsPdf = docHref(DOWNLOADS[0].file);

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
    <Card
      className={dark ? "border-gold bg-ink text-ink-foreground" : "border-gold/30"}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className={`font-display text-2xl ${dark ? "text-gold" : "text-gold-deep"}`}>
            {level.amount} {level.name}
          </p>
        </div>
        <span
          className={`rounded-full border border-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide ${dark ? "text-gold" : "text-gold-deep"}`}
        >
          {level.badge}
        </span>
      </div>
      <p className={`mt-4 ${dark ? "text-ink-muted" : ""}`}>{level.bestFor}</p>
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
          <h3 className={`text-base ${dark ? "text-gold" : "text-gold-deep"}`}>Brand visibility</h3>
          <BenefitList items={level.brand} dark={dark} />
        </div>
        <div>
          <h3 className={`text-base ${dark ? "text-gold" : "text-gold-deep"}`}>
            Engagement and access
          </h3>
          <BenefitList items={level.engage} dark={dark} />
        </div>
        <div>
          <h3 className={`text-base ${dark ? "text-gold" : "text-gold-deep"}`}>
            Impact and recognition
          </h3>
          <BenefitList items={level.impact} dark={dark} />
        </div>
      </div>
    </Card>
  );
}

export function Partnerships() {
  return (
    <Section labelledBy="partnerships">
      <H2 id="partnerships">Year-Round Program Partnerships</H2>
      <p className="mt-4 max-w-4xl text-lg">
        A BGWYP partnership is year-round operating support for the whole program, not sponsorship of
        a single event. It keeps the program running from summer through spring: staff and mentors,
        curriculum and materials, meals, and transportation for our first cohort of 60 Baltimore young
        people, ages 11 to 24. Partnerships work alongside grants, personal gifts, and our future
        endowment to keep BGWYP steady for years to come.
      </p>

      <Card className="mt-10 border-2 border-gold">
        <p className="font-display text-2xl text-gold-deep">$6,630, Sponsor a Student.</p>
        <p className="mt-4 text-lg">
          Covers one young person for the full program year: summer and school-year sessions,
          mentoring, materials, meals, and transportation. Our Year 1 operating budget is $397,808
          for 60 students, about $6,630 each. Student sponsorships, partnerships, grants, personal
          gifts, and our future endowment together fund the full cohort.
        </p>
      </Card>

      <div className="mt-10">
        <p className="text-lg font-semibold">
          Founding campaign goal for partnerships: {money(FUNDING.partnershipsGoal)}.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {OUTCOMES.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </div>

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
          Next step: email us to set up a 15-minute call, or ask us to build a custom or multi-year
          package.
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
        {levelsPdf ? (
          <p className="mt-4">
            <a
              href={levelsPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              Download the partnership sheet (PDF)
            </a>
          </p>
        ) : null}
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
