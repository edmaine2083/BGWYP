import { CONTACT_EMAIL, ORG } from "@/config";
import { Contactish, PhoneLink } from "@/components/site/Contactish";
import { Card, H2, Section } from "@/components/site/ui";

const STEPS = [
  "Send a short introduction (organization, focus area, timeline) with the form or by email. No proposal or letter of inquiry is needed yet.",
  "We reply within two business days.",
  "We schedule a call about fit, timing and structure, including fiscal-sponsorship options if your rules require a 501(c)(3) today.",
];

export function HowToStart() {
  return (
    <Section tone="paper" labelledBy="start-h">
      <H2 id="start-h">How to start</H2>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step}>
            <Card className="h-full">
              <span
                aria-hidden
                className="grid h-12 w-12 place-items-center rounded-full border-2 border-gold bg-gold font-display text-lg text-ink"
              >
                {index + 1}
              </span>
              <p className="mt-4">{step}</p>
            </Card>
          </li>
        ))}
      </ol>
      <Card className="mt-8 border-2 border-gold">
        <p className="text-lg">
          <span className="font-semibold">For grant and partnership inquiries:</span>{" "}
          {ORG.grantsContact} · <Contactish value={CONTACT_EMAIL} /> · <PhoneLink />
        </p>
        <a href="#inquiry" className="btn btn-gold mt-5">
          Introduce yourself
        </a>
      </Card>
    </Section>
  );
}
