import type { ReactNode } from "react";
import { CONTACT_EMAIL, FUNDING, ORG } from "@/config";
import { money } from "@/lib/format";
import { Contactish, PhoneLink } from "@/components/site/Contactish";
import { InKindThermometer } from "@/components/site/InKindThermometer";
import { H2, Section, T } from "@/components/site/ui";
import { Downloads } from "./DocLinks";

const ROWS: { label: string; value: ReactNode; wide?: boolean }[] = [
  { label: "Legal name", value: ORG.legalName, wide: true },
  { label: "Status", value: ORG.status, wide: true },
  { label: "Incorporated", value: `${ORG.incorporated} (Maryland)` },
  { label: "EIN", value: ORG.ein },
  {
    label: "SAM.gov UEI",
    value: (
      <>
        {ORG.uei}
        <span className="block text-sm font-normal text-muted-foreground">{ORG.ueiNote}</span>
      </>
    ),
  },
  { label: "Ages served", value: ORG.ages },
  { label: "First cohort", value: `${ORG.cohortSize} young people, ${ORG.cohortLaunch}` },
  { label: "Cost per young person", value: `About ${money(FUNDING.perYouth)}` },
  {
    label: "Year 1 goal",
    value: (
      <>
        {money(FUNDING.goal)}
        <span className="block text-sm font-normal text-muted-foreground">
          {money(FUNDING.operating)} operating budget + {money(FUNDING.reserve)} operating reserve
        </span>
      </>
    ),
    wide: true,
  },
  {
    label: "Governance",
    value:
      "Board of directors with finance, grants, governance, education, and risk and safeguarding committees",
    wide: true,
  },
  {
    label: "Contact",
    value: (
      <>
        <Contactish value={CONTACT_EMAIL} /> · <PhoneLink />
      </>
    ),
    wide: true,
  },
];

export function FunderSnapshot() {
  return (
    <Section id="funders" labelledBy="funders-h" className="scroll-mt-26">
      <H2 id="funders-h">For Funders</H2>
      <dl className="mt-8 grid gap-x-8 gap-y-6 rounded-xl border-2 border-gold bg-card p-6 shadow-card sm:grid-cols-2 md:p-8 lg:grid-cols-4">
        {ROWS.map(({ label, value, wide }) => (
          <div key={label} className={wide ? "sm:col-span-2" : undefined}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-semibold break-words">
              {typeof value === "string" ? <T>{value}</T> : value}
            </dd>
          </div>
        ))}
      </dl>
      <Downloads />
      <div className="mt-8">
        <InKindThermometer variant="compact" />
      </div>
    </Section>
  );
}
