import { useMemo, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { CONTACT_EMAIL,
  CONTACT_PHONE,
  DONATIONS_ENABLED,
  ENROLLMENT_OPEN,
  ORG,
  ORG_IDS, SHOW_DONATE } from "@/config";
import { seo } from "@/lib/seo";
import { PageHero, Section } from "@/components/site/ui";
import { Contactish, PhoneLink } from "@/components/site/Contactish";

type Item = { q: string; text: string; answer: ReactNode };
type Group = { id: string; title: string; intro: string; items: Item[] };

const linkCls =
  "font-semibold text-gold-deep underline focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold";

const STATUS_ANSWER = `BGWYP is a Maryland nonprofit corporation (EIN: ${ORG.ein}). Our 501(c)(3) application is pending; we are not yet tax-exempt, and contributions are not currently tax-deductible.`;

const GROUPS: Group[] = [
  {
    id: "families",
    title: "For families and young people",
    intro: "Who the program is for, what it covers, and how we keep young people safe.",
    items: [
      {
        q: "Who can join?",
        text: "Young people ages 11 to 24 in Baltimore. Our first cohort will have 60 seats. Join the interest list on our Programs page to hear first.",
        answer: (
          <>
            Young people ages 11 to 24 in Baltimore. Our first cohort will have 60 seats. Join the
            interest list on our{" "}
            <Link to="/programs" hash="interest" className={linkCls}>
              Programs
            </Link>{" "}
            page to hear first.
          </>
        ),
      },
      {
        q: "When and where?",
        text: "Our first cohort launches June 2027 in Baltimore. We share site details and exact dates with registered families. People on the interest list will hear first when enrollment opens.",
        answer: (
          <>
            Our first cohort launches June 2027 in Baltimore. We share site details and exact dates
            with registered families. People on the{" "}
            <Link to="/programs" hash="enroll" className={linkCls}>
              interest list
            </Link>{" "}
            will hear first when enrollment opens.
          </>
        ),
      },
      {
        q: "Does it cost anything?",
        text: "No. The program is free for families.",
        answer: "No. The program is free for families.",
      },
      {
        q: "What do young people learn?",
        text: "There are four stages, based on grade or age: Foundations (grades 6–8), Exploration (grades 9–10), Mastery (grades 11–12), and Transition-Age (ages 18–24). Each stage covers how money, work, and ownership work. Young people leave with something real, like a budget, a resume, or a plan. See the Programs page for the full list.",
        answer: (
          <>
            There are four stages, based on grade or age: Foundations (grades 6–8), Exploration
            (grades 9–10), Mastery (grades 11–12), and Transition-Age (ages 18–24). Each stage
            covers how money, work, and ownership work. Young people leave with something real, like
            a budget, a resume, or a plan. See the{" "}
            <Link to="/programs" className={linkCls}>
              Programs
            </Link>{" "}
            page for the full list.
          </>
        ),
      },
      {
        q: "How many seats are in the first cohort?",
        text: "The first cohort has 60 seats. Space depends on funding. We will share how seats are filled before enrollment opens.",
        answer:
          "The first cohort has 60 seats. Space depends on funding. We will share how seats are filled before enrollment opens.",
      },
      {
        q: "How do you keep young people safe?",
        text: "We screen and train every adult before any contact with a young person. Screening means fingerprint, FBI, and sex-offender registry checks. No adult is ever alone with a young person, in person or online. See our Safety page for the full policy.",
        answer: (
          <>
            We screen and train every adult before any contact with a young person. Screening means
            fingerprint, FBI, and sex-offender registry checks. No adult is ever alone with a young
            person, in person or online. See our{" "}
            <Link to="/safety" className={linkCls}>
              Safety
            </Link>{" "}
            page for the full policy.
          </>
        ),
      },
      {
        q: "How do families join the interest list?",
        text: ENROLLMENT_OPEN
          ? "Enrollment is open. Space is limited to 60 and depends on funding. Add your name on the Programs page. We email you when enrollment details are announced."
          : "Enrollment is not open. Add your name on the Programs page. We email you when enrollment details are announced.",
        answer: ENROLLMENT_OPEN ? (
          <>
            Enrollment is open. Space is limited to 60 and depends on funding. Add your name on the{" "}
            <Link to="/programs" hash="enroll" className={linkCls}>
              Programs
            </Link>{" "}
            page. We email you when enrollment details are announced.
          </>
        ) : (
          <>
            Enrollment is not open. Add your name on the{" "}
            <Link to="/programs" hash="enroll" className={linkCls}>
              Programs
            </Link>{" "}
            page. We email you when enrollment details are announced.
          </>
        ),
      },
      {
        q: "Will sessions be virtual or in person?",
        text: "The program runs at a site in Baltimore. We share site details with registered families. The School-Year Program also has a virtual check-in each month.",
        answer:
          "The program runs at a site in Baltimore. We share site details with registered families. The School-Year Program also has a virtual check-in each month.",
      },
      {
        q: "How do I report a concern?",
        text: `If a young person is in immediate danger, call 911. To report suspected child abuse or neglect in Maryland, call 1-800-91-PREVENT (1-800-917-7383). To raise any concern with BGWYP, email ${CONTACT_EMAIL} or use the Contact form and choose "Safety concern."`,
        answer: (
          <>
            If a young person is in immediate danger, call 911. To report suspected child abuse or
            neglect in Maryland, call 1-800-91-PREVENT (1-800-917-7383). To raise any concern with
            BGWYP, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkCls}>
              {CONTACT_EMAIL}
            </a>{" "}
            or use the{" "}
            <Link to="/contact" search={{ topic: "safety" }} className={linkCls}>
              Contact form
            </Link>{" "}
            and choose &quot;Safety concern.&quot;
          </>
        ),
      },
    ],
  },
  {
    id: "volunteers",
    title: "For volunteers and mentors",
    intro: "How adults can help, and the screening that comes first.",
    items: [
      {
        q: "How can I volunteer or mentor?",
        text: "Apply on our Get Involved page. Every volunteer who works with youth is screened and trained first.",
        answer: (
          <>
            Apply on our{" "}
            <Link to="/get-involved" className={linkCls}>
              Get Involved
            </Link>{" "}
            page. Every volunteer who works with youth is screened and trained first.
          </>
        ),
      },
    ],
  },
  {
    id: "partners",
    title: "For partners and supporters",
    intro: "Schools, businesses, community groups, and people who want to give or work with us.",
    items: [
      {
        q: "Are you a 501(c)(3)?",
        text: `${STATUS_ANSWER} ${ORG_IDS}.`,
        answer: (
          <>
            <p>{STATUS_ANSWER}</p>
            <p className="mt-2">{ORG_IDS}</p>
          </>
        ),
      },
      {
        q: "Can I give a tax-deductible gift?",
        text: "We are not accepting gifts yet. Whether gifts will be deductible depends on IRS approval of our application. Leave your email and we'll tell you when giving opens.",
        answer: (
          <>
            We are not accepting gifts yet. Whether gifts will be deductible depends on IRS approval
            of our application. Leave your email and we'll tell you when giving opens on the{" "}
            <Link
              to={SHOW_DONATE ? "/donate" : "/get-involved"}
              hash={SHOW_DONATE ? "notify" : "updates"}
              className={linkCls}
            >
              {SHOW_DONATE ? "notify list" : "updates list"}
            </Link>
            .
          </>
        ),
      },
      {
        q: "How can my business or organization help?",
        text: "You can host a sector shadow, lead a guest session, or share meeting space. Visit our Partner page to talk with us.",
        answer: (
          <>
            You can host a sector shadow, lead a guest session, or share meeting space. Visit our{" "}
            <Link to="/partner" className={linkCls}>
              Partner
            </Link>{" "}
            page to talk with us.
          </>
        ),
      },
      {
        q: "What kinds of organizations work with BGWYP?",
        text: "Schools, employers, banks, colleges, and community groups. It helps to offer something specific, such as sector shadows, a meeting room, or a guest session.",
        answer:
          "Schools, employers, banks, colleges, and community groups. It helps to offer something specific, such as sector shadows, a meeting room, or a guest session.",
      },
      {
        q: "How long does a partnership last?",
        text: "A partnership runs for the full program year: an eight-week Summer Accelerator and sessions three times a month from September through May. The first cohort launches June 2027.",
        answer:
          "A partnership runs for the full program year: an eight-week Summer Accelerator and sessions three times a month from September through May. The first cohort launches June 2027.",
      },
      {
        q: "What does a sponsorship fund?",
        text: DONATIONS_ENABLED
          ? "Sponsorships are operating support for the whole program, such as staff, mentors and materials."
          : "Sponsorships are operating support for the whole program, such as staff, mentors and materials. Giving is not open yet.",
        answer: DONATIONS_ENABLED
          ? "Sponsorships are operating support for the whole program, such as staff, mentors and materials."
          : "Sponsorships are operating support for the whole program, such as staff, mentors and materials. Giving is not open yet.",
      },
      {
        q: "Is there a written commitment?",
        text: `Partners confirm their role in a letter of commitment. Email ${CONTACT_EMAIL} and we can send the template.`,
        answer: (
          <>
            Partners confirm their role in a letter of commitment. Email{" "}
            <Contactish value={CONTACT_EMAIL} kind="mail" /> and we can send the template.
          </>
        ),
      },
      {
        q: "Can a school or community group partner?",
        text: "Yes. Schools and community groups can host, share space, or lead a guest session. You can also take the community survey. It tells us what young people in your neighborhood need.",
        answer: (
          <>
            Yes. Schools and community groups can host, share space, or lead a guest session. You
            can also take the{" "}
            <Link to="/surveys" className={linkCls}>
              community survey
            </Link>
            . It tells us what young people in your neighborhood need.
          </>
        ),
      },
      {
        q: "Can we talk about a funding partnership?",
        text: DONATIONS_ENABLED
          ? `Yes. Email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}.`
          : `Yes. Email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}. Public giving is not open yet.`,
        answer: (
          <>
            Yes. Email <Contactish value={CONTACT_EMAIL} kind="mail" /> or call <PhoneLink />
            {DONATIONS_ENABLED ? "." : ". Public giving is not open yet."}
          </>
        ),
      },
      {
        q: "How is BGWYP governed?",
        text: "We have an independent Board. It has committees for finance, education, grants, governance, and risk and safeguarding. We have written policies on conflicts of interest and related parties. The Executive Director’s pay is set by disinterested directors, who have no personal stake in it.",
        answer:
          "We have an independent Board. It has committees for finance, education, grants, governance, and risk and safeguarding. We have written policies on conflicts of interest and related parties. The Executive Director’s pay is set by disinterested directors, who have no personal stake in it.",
      },
      {
        q: "How do we start a partnership?",
        text: `Tell us a little about your group. Use the form on the Partner page, email ${CONTACT_EMAIL}, or call ${CONTACT_PHONE}. We reply within two business days.`,
        answer: (
          <>
            Tell us a little about your group. Use the form on the{" "}
            <Link to="/partner" className={linkCls}>
              Partner
            </Link>{" "}
            page, email <Contactish value={CONTACT_EMAIL} kind="mail" />, or call <PhoneLink />. We
            reply within two business days.
          </>
        ),
      },
      {
        q: "What should we have ready before we reach out?",
        text: "Families: tell us the young person's age or grade, and that they are in Baltimore. Partners: tell us what you can offer, such as sector shadows, a meeting room, or a guest session. Also tell us who we should contact.",
        answer: (
          <>
            <p>
              Families: tell us the young person&apos;s age or grade, and that they are in
              Baltimore.
            </p>
            <p className="mt-2">
              Partners: tell us what you can offer, such as sector shadows, a meeting room, or a guest
              session. Also tell us who we should contact.
            </p>
          </>
        ),
      },
    ],
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GROUPS.flatMap((group) => group.items).map(({ q, text }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

export const Route = createFileRoute("/faq")({
  head: () => {
    const head = seo(
      "/faq",
      "Baltimore Youth Program Questions for Families",
      "Answers for families, volunteers, and partners about joining BGWYP, safety, and getting started.",
    );
    return {
      ...head,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd) }],
    };
  },
  component: Faq,
});

function matches(group: Group, item: Item, query: string) {
  const haystack = `${group.title} ${group.intro} ${item.q} ${item.text}`.toLowerCase();
  return haystack.includes(query);
}

function Faq() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      GROUPS.map((group) => ({
        ...group,
        items: needle ? group.items.filter((item) => matches(group, item, needle)) : group.items,
      })).filter((group) => group.items.length > 0),
    [needle],
  );
  const count = visible.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <PageHero title="FAQ" intro="Answers for families, volunteers, partners, and supporters." />
      <Section>
        <div className="mx-auto max-w-3xl">
          <label htmlFor="faq-search" className="font-semibold text-gold-deep">
            Search questions
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try safety, sponsorship, or interest list"
            className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
          />
          {needle ? (
            <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
              {count === 0
                ? "No questions match that search."
                : `${count} matching ${count === 1 ? "question" : "questions"}.`}
            </p>
          ) : null}
          {visible.map((group) => (
            <section key={group.id} aria-labelledby={`${group.id}-h`} className="mt-10">
              <h2
                id={`${group.id}-h`}
                className="text-xl normal-case tracking-normal text-gold-deep"
              >
                {group.title}
              </h2>
              <p className="mt-2 text-base">{group.intro}</p>
              <div className="mt-4">
                {group.items.map(({ q, answer }) => (
                  <details key={q} className="group border-b border-border">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display text-lg focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold [&::-webkit-details-marker]:hidden">
                      {q}
                      <ChevronDown
                        aria-hidden
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <div className="pb-4 text-base">{answer}</div>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <div className="mt-12 text-center">
            <p className="text-lg">Have a question not listed here?</p>
            <Link to="/contact" className="btn btn-gold mt-4">
              Contact our team directly
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
