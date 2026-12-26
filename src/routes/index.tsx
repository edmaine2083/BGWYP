import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { BookOpen, Hammer, Users } from "lucide-react";
import { SUPPORT_HREF } from "@/config";
import { seo } from "@/lib/seo";
import { AnimatedLogo } from "@/components/site/AnimatedLogo";
import { Card, H2, Photo, Reveal, Section } from "@/components/site/ui";
import { PHOTOS } from "@/content/photos";
import { InKindThermometer } from "@/components/site/InKindThermometer";
import { Skyline } from "@/components/site/Skyline";
import { WORKSHOPS, WORKSHOP_AGES, WORKSHOP_TIME } from "@/content/workshops";
import { WorkshopLocationLink } from "@/components/programs/Workshops";

export const Route = createFileRoute("/")({
  head: () => {
    const head = seo(
      "/",
      "BGWYP | Money Skills & Career Paths for Baltimore Youth",
      "Building Generational Wealth Youth Program teaches Baltimore young people ages 11 to 24 how money, work, and ownership really work.",
    );
    return {
      ...head,
      links: [
        ...(head.links ?? []),
        { rel: "preload", as: "image", href: "/bgwyp-logo-hero.webp" },
      ],
    };
  },
  component: Home,
});

const STATEMENTS = [
  { icon: BookOpen, t: "Learn.", d: "Age-matched financial education in four stages.", photo: PHOTOS.group },
  { icon: Hammer, t: "Build.", d: "Real work: a budget, a resume, a college or job packet, a plan.", photo: PHOTOS.practice },
  { icon: Users, t: "Lead.", d: "Mentors, shadows, and a community that stays.", photo: PHOTOS.highFive },
];
const WAITING_STATS: [string, string, string, string?][] = [
  ["Fewer than half", "of Baltimore City graduates enroll in college the fall after high school.", "1"],
  [
    "16 out of about 4,300",
    "Baltimore City Schools graduates about 4,300 students a year, but only 16 started a youth apprenticeship in 2023–24.",
    "2",
  ],
  [
    "1 in 3 vs. 3 in 4",
    "Nearly 3 in 4 Baltimoreans are people of color, but only about 1 in 3 of the city’s businesses with employees is minority-owned. Ownership is a path to wealth that too few young people are ever shown.",
    "3",
    "Ownership gap",
  ],
  [
    "15 to 19 points",
    "higher credit scores for young adults in states that required a personal finance course in high school, compared with peers in nearby states.",
    "4",
  ],
];
const APPROACH_CARDS: { title: string; body: ReactNode }[] = [
  {
    title: "Education changes behavior.",
    body: (
      <>
        Across 76 randomized experiments with more than 160,000 people, financial education improved both financial knowledge and financial behavior.
        <sup>7</sup>
      </>
    ),
  },
  {
    title: "Credit is built early.",
    body: (
      <>
        Young adults in states that required a personal finance course had higher credit scores than peers in nearby states.
        <sup>4</sup> Credit history starts in the late teens and early twenties, years before a first mortgage, so we start early.
      </>
    ),
  },
  {
    title: "Accounts make saving automatic.",
    body: (
      <>
        In the SEED for Oklahoma Kids experiment, college savings accounts opened at birth with an automatic $1,000 deposit let children build real savings even when their families added nothing.
        <sup>8</sup> That is why BGWYP is building a path to real savings accounts with credit union partners.
      </>
    ),
  },
  {
    title: "Education alone isn’t enough.",
    body: "Access and rules matter too. That is why we pair learning with real accounts, mentors, and partners who open doors.",
  },
];
function Home() {
  return (
    <>
      <section className="band-dark relative overflow-hidden px-5 pt-16 pb-0 md:pt-24" aria-labelledby="hero-h">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-display text-sm tracking-[0.25em] text-gold">EDUCATE. EMPOWER. ELEVATE. BUILD LEGACIES.</p>
            <h1 id="hero-h" className="mt-5 text-3xl text-ink-foreground md:text-5xl">
              Money skills. Career paths. Real ownership. <span className="text-gold">For Baltimore youth.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-muted">
              Building Generational Wealth Youth Program teaches young people ages 11 to 24 how money, work, and ownership really work, and stays with them for years.
            </p>
            <p className="mt-4 max-w-xl text-gold">
              Our first cohort launches June 2027 in Baltimore. Site details are shared with
              registered families.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/programs" className="btn btn-gold">See our programs</Link>
              <a href={SUPPORT_HREF} className="btn btn-outline-gold">Get Notified</a>
            </div>
          </div>
          <div className="mx-auto w-72 md:w-full md:max-w-md">
            <AnimatedLogo />
          </div>
        </div>
        <Skyline className="relative mx-auto mt-12 block w-full max-w-6xl text-gold/50" />
      </section>

      <Section labelledBy="workshops-home" tone="paper">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Photo
            src="/workshops/banner.jpg"
            alt="Money and Careers: free Saturday workshops for Baltimore teens."
            width={1200}
            height={600}
            className="rounded-xl"
          />
          <div>
            <H2 id="workshops-home">Free Money &amp; Careers Workshops</H2>
            <p className="mt-4 text-lg">
              For Baltimore teens ages {WORKSHOP_AGES}. {WORKSHOP_TIME}. Location:{" "}
              <WorkshopLocationLink />.
            </p>
            <ul className="mt-4 space-y-2">
              {WORKSHOPS.map((w) => (
                <li key={w.title}>
                  <span className="font-semibold">{w.date}:</span> {w.title}
                </li>
              ))}
            </ul>
            <Link to="/workshops" className="btn btn-gold mt-6">Sign up for a workshop</Link>
          </div>
        </div>
      </Section>

      <Section labelledBy="pillars">
        <h2 id="pillars" className="sr-only">What young people do</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {STATEMENTS.map(({ icon: Icon, t, d, photo }) => (
            <Reveal key={t}>
              <Card className="h-full overflow-hidden p-0 text-center">
                <Photo src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
                <div className="p-6">
                  <span className="icon-ring"><Icon aria-hidden /></span>
                  <h3 className="mt-4 text-2xl text-gold-deep">{t}</h3>
                  <p className="mt-2">{d}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper" labelledBy="why">
        <Reveal className="mx-auto max-w-5xl text-center">
          <H2 id="why">The cost of waiting is too high.</H2>
          <div className="gold-rule mx-auto my-6 w-32" />
          <ul className="grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {WAITING_STATS.map(([title, body, note, label]) => (
              <li key={note}>
                <Card className="flex h-full flex-col">
                  <h3 className={`order-2 font-display text-2xl uppercase tracking-wide text-gold-deep md:text-3xl${label ? " mt-2" : ""}`}>{title}</h3>
                  {label ? <p className="order-1 text-sm font-semibold tracking-wide text-gold-deep">{label}</p> : null}
                  <p className="order-3 mt-3 text-base">
                    {body}
                    <sup>{note}</sup>
                  </p>
                </Card>
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-3xl">
            <p className="mt-10 text-lg">
              College, the skilled trades, and business ownership are all paths to building wealth,
              but most young people are never shown how to weigh them, pay for them, or start down
              any of them. Too many graduate with no plan and learn about money the hard way, one
              costly mistake at a time.
            </p>
            <p className="mt-4 text-lg">
              <span className="font-semibold text-gold-deep">It doesn’t have to be this way.</span>{" "}
              When young people are taught how money works, it shows: in randomized studies, financial education improves both what people know and what they do.
              <sup>7</sup> BGWYP helps young
              people compare college, apprenticeships, and entrepreneurship by real cost and real
              return. Then we help them take the next step with a financial aid application, a trade
              pathway, or a business plan, alongside mentors who stay with them for years. BGWYP is built so young people leave with more than good intentions: a plan, a savings habit, and the skills to build wealth and legacies on purpose.
            </p>
            <p className="mt-6 text-[10px] leading-snug text-muted-foreground">
              Sources: <sup>1</sup> Baltimore Education Research Consortium, 2023. <sup>2</sup>{" "}
              Abell Foundation, 2024. <sup>3</sup> U.S. Census Bureau, Annual Business Survey (2023 data) and Population Estimates (Vintage 2025), via{" "}
              <a href="https://www.census.gov/quickfacts/fact/table/baltimorecitycountymaryland/HSG445223" className="underline">QuickFacts.</a>{" "}
              <sup>4</sup>{" "}
              <a href="https://www.ssc.wisc.edu/~jmcollin/wp/wp-content/uploads/2015/05/FinEdState_Collins.pdf" className="underline" target="_blank" rel="noopener noreferrer">Urban, Schmeiser, Collins and Brown, Economics of Education Review (2020).</a>{" "}
              <sup>5</sup>{" "}
              <a href="https://www.federalreserve.gov/econres/notes/feds-notes/greater-wealth-greater-uncertainty-changes-in-racial-inequality-in-the-survey-of-consumer-finances-20231018.html" className="underline" target="_blank" rel="noopener noreferrer">Aladangady, Chang and Krimmel, Federal Reserve FEDS Notes (2023).</a>{" "}
              <sup>6</sup>{" "}
              <a href="https://baltimorecity.gov/vacants" className="underline" target="_blank" rel="noopener noreferrer">City of Baltimore, vacant properties plan.</a>{" "}
              <sup>7</sup>{" "}
              <a href="https://www.nber.org/papers/w27057" className="underline" target="_blank" rel="noopener noreferrer">Kaiser, Lusardi, Menkhoff and Urban, Journal of Financial Economics (2022).</a>{" "}
              <sup>8</sup>{" "}
              <a href="https://csd.wustl.edu/?p=7250" className="underline" target="_blank" rel="noopener noreferrer">Beverly, Clancy, Huang and Sherraden, Center for Social Development, Washington University (2015).</a>
            </p>
          </div>
        </Reveal>
      </Section>

      <Section labelledBy="ownership">
        <Reveal className="mx-auto max-w-3xl text-center">
          <H2 id="ownership">Ownership starts at home.</H2>
          <div className="gold-rule mx-auto my-6 w-32" />
          <p className="text-lg">
            For most families, a home is where wealth is built and passed down. In 2022, the typical Black family held about $16 in wealth for every $100 held by the typical white family, and only about 46 percent of Black families owned their homes.
            <sup>5</sup>
          </p>
          <p className="mt-4 text-lg">
            Baltimore is now committing $3 billion over 15 years to bring vacant rowhouses back to life.
            <sup>6</sup> A rehabbed rowhouse bought by a longtime family can become the down payment or inheritance of a young person who is 15 today. We want Baltimore’s young people ready to buy on the blocks where they grew up, with savings, strong credit, and a plan.
          </p>
        </Reveal>
      </Section>

      <Section tone="paper" labelledBy="approach">
        <Reveal className="mx-auto max-w-5xl text-center">
          <H2 id="approach">Why this approach works.</H2>
          <div className="gold-rule mx-auto my-6 w-32" />
          <ul className="grid gap-6 text-left md:grid-cols-2">
            {APPROACH_CARDS.map(({ title, body }) => (
              <li key={title}>
                <Card className="h-full">
                  <h3 className="text-xl font-semibold text-gold-deep">{title}</h3>
                  <p className="mt-3">{body}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section labelledBy="cta">
        <div className="rounded-xl border-2 border-gold p-8 text-center md:p-12">
          <H2 id="cta">Help us launch our first cohort.</H2>
          <p className="mx-auto mt-4 max-w-2xl text-lg">Join the launch list, host a shadow, or introduce us to a partner.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/get-involved" className="btn btn-gold">Get involved</Link>
            <Link to="/partner" className="btn btn-outline-deep">Partner with us</Link>
          </div>
          <div className="mx-auto mt-10 max-w-2xl">
            <InKindThermometer variant="compact" />
          </div>
        </div>
      </Section>
    </>
  );
}
