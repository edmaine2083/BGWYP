import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { CONTACT_EMAIL } from "@/config";
import { Contactish, PhoneLink } from "@/components/site/Contactish";
import { seo } from "@/lib/seo";
import { Card, H2, PageHero, Reveal, Section } from "@/components/site/ui";

export const Route = createFileRoute("/safety")({
  head: () =>
    seo(
      "/safety",
      "How We Protect Young People",
      "Screening, training, ratios, reporting, safe pickup, online safety, and independent oversight at BGWYP.",
    ),
  component: Safety,
});

const ITEMS = [
  "We screen every adult before they have any contact with a young person. Screening means fingerprint, FBI, and sex-offender registry checks.",
  "Every adult is trained before they start, and every year after. They learn about boundaries, warning signs, and reporting.",
  "No adult is ever alone with a young person. In person or online.",
  "We keep enough adults with each group. There is one adult for every ten young people in Grades 6 to 8, and one for every fifteen in older groups.",
  "Clear reporting. Suspected abuse or neglect is reported immediately to the right authorities, as Maryland law requires.",
  "Safe pickup. Young people go home only with adults their family has listed. Those adults must show photo ID.",
  "Online safety. Adults use only BGWYP channels, with a parent copied. No private messages.",
  "We will have insurance and a signed site agreement before we open. No young person is on site until both are in place.",
  "Independent oversight. A Board committee reviews safety, screening, incidents, and insurance.",
];

function Safety() {
  return (
    <>
      <PageHero
        title="How We Protect Young People"
        intro="Plain language for parents, funders, and partners."
        lead="Young people's safety comes before everything else. Here is what we do."
      />
      <Section labelledBy="report">
        <div className="rounded-xl border-2 border-gold bg-card p-8">
          <H2 id="report">Report a concern</H2>
          <ul className="mt-4 space-y-3 text-lg">
            <li>If someone is in immediate danger, call 911.</li>
            <li>
              If you suspect child abuse or neglect in Maryland, call 1-800-91-PREVENT
              (1-800-917-7383). This is the Maryland Department of Human Services line. Read more
              about{" "}
              <a
                href="https://dhs.maryland.gov/child-protective-services/"
                className="font-semibold text-gold-deep underline"
              >
                Child Protective Services
              </a>
              .
            </li>
            <li>In a mental health crisis, call or text 988 (Suicide &amp; Crisis Lifeline).</li>
            <li>
              If you have a concern about BGWYP staff or volunteers, email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-gold-deep underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or use the{" "}
              <Link
                to="/contact"
                search={{ topic: "safety" }}
                className="font-semibold text-gold-deep underline"
              >
                Contact form
              </Link>{" "}
              and choose &quot;Safety concern.&quot;
            </li>
          </ul>
        </div>
      </Section>
      <Section>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((t) => (
            <li key={t}>
              <Reveal className="h-full">
                <Card className="flex h-full gap-4">
                  <span className="icon-ring">
                    <ShieldCheck aria-hidden />
                  </span>
                  <p>{t}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="paper" labelledBy="concerns">
        <div className="rounded-xl border-2 border-gold bg-card p-8">
          <H2 id="concerns">Questions or concerns?</H2>
          <p className="mt-4 text-lg">
            Contact us at <Contactish value={CONTACT_EMAIL} kind="mail" /> or <PhoneLink />.
          </p>
          <p className="mt-2 text-lg font-semibold">If a young person is in danger, call 911.</p>
        </div>
      </Section>
    </>
  );
}
