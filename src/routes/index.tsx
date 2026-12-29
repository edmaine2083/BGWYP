import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Hammer, Users } from "lucide-react";
import { APP_URL } from "@/config";
import { seo } from "@/lib/seo";
import { AnimatedLogo } from "@/components/site/AnimatedLogo";
import { Card, H2, Photo, Reveal, Section } from "@/components/site/ui";
import { PHOTOS } from "@/content/photos";
import { InKindThermometer } from "@/components/site/InKindThermometer";
import { Skyline } from "@/components/site/Skyline";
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
  {
    icon: BookOpen,
    t: "Learn.",
    d: "Money lessons matched to their age, from a first budget to credit and saving.",
    photo: PHOTOS.group,
  },
  {
    icon: Hammer,
    t: "Build.",
    d: "A budget, a resume and a plan for college, a trade or a job.",
    photo: PHOTOS.practice,
  },
  {
    icon: Users,
    t: "Lead.",
    d: "Time with mentors and days inside real workplaces.",
    photo: PHOTOS.highFive,
  },
];

const HOME_STATS: [string, string, string][] = [
  ["Fewer than half", "of Baltimore City graduates enroll in college the fall after high school.", "1"],
  ["16 out of about 4,300", "graduates started a youth apprenticeship in 2023–24.", "2"],
  [
    "15 to 19 points",
    "higher credit scores for young adults in states that required a personal finance course, compared with peers in nearby states.",
    "3",
  ],
];

const WORKSHOP_DATES = [
  ["February 20, 2027", "What Careers Really Pay"],
  ["March 6, 2027", "Budgeting and Setting Goals"],
  ["March 13, 2027", "Your First Paycheck"],
] as const;

function Home() {
  return (
    <>
      <section className="band-dark relative overflow-hidden px-5 pt-16 pb-0 md:pt-24" aria-labelledby="hero-h">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-display text-sm tracking-[0.25em] text-gold">
              Free workshops start Saturday, February 20
            </p>
            <h1 id="hero-h" className="mt-5 text-3xl text-ink-foreground md:text-5xl">
              Money skills. Career paths. Real ownership. For Baltimore youth.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-muted">
              We teach young people ages 11 to 24 how money, work and ownership really work, with mentors who stick around.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/workshops" className="btn btn-gold">
                Sign up for a free workshop
              </Link>
              <Link to="/programs" className="btn btn-outline-gold">
                See our programs
              </Link>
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
            widths={[560, 800, 1200]}
            sizes="(min-width: 1192px) 560px, (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 40px)"
            className="rounded-xl"
          />
          <div>
            <H2 id="workshops-home">Free Money &amp; Careers Workshops</H2>
            <p className="mt-4 text-lg">
              Three Saturday mornings for Baltimore teens ages 14 to 18. Come to one or all three.
            </p>
            <ul className="mt-4 space-y-2">
              {WORKSHOP_DATES.map(([date, title]) => (
                <li key={title}>
                  {date}: {title}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-lg">
              10:00 AM to 12:30 PM at <WorkshopLocationLink />
            </p>
            <p className="mt-2">Snow date: March 20, 2027</p>
            <Link to="/workshops" className="btn btn-gold mt-6">
              Save a spot
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">Under 18? A parent or guardian signs up.</p>
          </div>
        </div>
      </Section>

      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          <li>
            <Card className="flex h-full flex-col">
              <h2 className="text-2xl text-gold-deep">For teens and families</h2>
              <p className="mt-3">
                Start with a free workshop. Our first cohort of 60 launches June 2027 in Baltimore. Site details are shared with registered families.
              </p>
              <div className="mt-auto pt-6">
                <Link to="/get-involved" hash="updates" className="btn btn-gold">
                  Get program updates
                </Link>
              </div>
            </Card>
          </li>
          <li>
            <Card className="flex h-full flex-col">
              <h2 className="text-2xl text-gold-deep">For schools, employers and mentors</h2>
              <p className="mt-3">Host a shadow day, lead a session, offer space or mentor a young person.</p>
              <div className="mt-auto pt-6">
                <Link to="/get-involved" className="btn btn-gold">
                  See how to help
                </Link>
                <p className="mt-4">
                  <Link to="/partner" className="font-semibold text-gold-deep underline">
                    Partnering as an organization?
                  </Link>
                </p>
              </div>
            </Card>
          </li>
        </ul>
      </Section>

      {APP_URL && (
        <Section labelledBy="money-app" tone="dark">
          <div className="mx-auto max-w-3xl text-center">
            <H2 id="money-app" onDark>
              Practice with BGWYP Money
            </H2>
            <p className="mt-4 text-lg text-ink-muted">
              Our free app has short lessons, quizzes, a savings tracker and a place to build a
              business pitch. Pick your stage, from grade 6 to age 24, and start.
            </p>
            <a href={APP_URL} className="btn btn-gold mt-8">
              Open the app
            </a>
          </div>
        </Section>
      )}

      <Section labelledBy="pillars" tone="paper">
        <H2 id="pillars">What young people do</H2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {STATEMENTS.map(({ icon: Icon, t, d, photo }) => (
            <Reveal key={t}>
              <Card className="h-full overflow-hidden p-0 text-center">
                <Photo
                  {...photo}
                  sizes="(min-width: 1192px) 366px, (min-width: 768px) calc((100vw - 94px) / 3), calc(100vw - 42px)"
                />
                <div className="p-6">
                  <span className="icon-ring">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="mt-4 text-2xl text-gold-deep">{t}</h3>
                  <p className="mt-2">{d}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="why">
        <Reveal className="mx-auto max-w-5xl text-center">
          <H2 id="why">Baltimore's young people deserve a plan.</H2>
          <div className="gold-rule mx-auto my-6 w-32" />
          <ul className="grid gap-6 text-left md:grid-cols-3">
            {HOME_STATS.map(([title, body, note]) => (
              <li key={note}>
                <Card className="flex h-full flex-col">
                  <h3 className="font-display text-2xl uppercase tracking-wide text-gold-deep md:text-3xl">{title}</h3>
                  <p className="mt-3 text-base">
                    {body}
                    <sup>{note}</sup>
                  </p>
                </Card>
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-3xl">
            <p className="mt-10 text-lg">
              College, a trade and a business can all build wealth. We help young people compare the cost and the payoff, then take the next step.
            </p>
            <p className="mt-6">
              <Link to="/why-it-matters" className="font-semibold text-gold-deep underline">
                Read the research
              </Link>
            </p>
            <p className="mt-6 text-[10px] leading-snug text-muted-foreground">
              Sources: <sup>1</sup> Baltimore Education Research Consortium, 2023. <sup>2</sup> Abell Foundation, 2024.{" "}
              <sup>3</sup>{" "}
              <a
                href="https://www.ssc.wisc.edu/~jmcollin/wp/wp-content/uploads/2015/05/FinEdState_Collins.pdf"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Urban, Schmeiser, Collins and Brown, Economics of Education Review (2020).
              </a>
            </p>
          </div>
        </Reveal>
      </Section>

      <Section labelledBy="founder" tone="paper">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[16rem_1fr]">
          <Photo
            src="/edward-shepard.jpg"
            alt="Edward J. Shepard, MBA, Founder and Executive Director of BGWYP"
            width={640}
            height={800}
            className="mx-auto w-56 rounded-xl md:w-full"
          />
          <div>
            <H2 id="founder">Why I started this</H2>
            <blockquote className="mt-6 space-y-4 text-lg">
              <p>
                "I started out knocking on doors, and nobody taught me the business. I learned it
                one mistake at a time, and a lot of those mistakes I never would have made if
                somebody had just sat down with me.
              </p>
              <p>
                Today I can see the opportunities in Baltimore, but I also see how far away they are
                for the city's youth. We ask them to be better without helping them be better.
              </p>
              <p>So I'm sitting down with them. I want to be the person I needed back then."</p>
            </blockquote>
            <p className="mt-4 font-semibold">Edward J. Shepard, MBA, Founder &amp; Executive Director</p>
            <p className="mt-4">
              <Link to="/about" className="font-semibold text-gold-deep underline">
                Meet our board
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="cta">
        <div className="rounded-xl border-2 border-gold p-8 text-center md:p-12">
          <H2 id="cta">Come see us in February.</H2>
          <p className="mx-auto mt-4 max-w-2xl text-lg">The workshops are free, and teens can come to just one.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/workshops" className="btn btn-gold">
              Sign up for a workshop
            </Link>
          </div>
          <p className="mt-6">
            <a href="mailto:info@bgwyp.org" className="font-semibold text-gold-deep underline">
              Questions? Email info@bgwyp.org
            </a>
          </p>
          <div className="mx-auto mt-10 max-w-2xl">
            <InKindThermometer variant="compact" />
          </div>
        </div>
      </Section>
    </>
  );
}
