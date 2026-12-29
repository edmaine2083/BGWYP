import { createFileRoute } from "@tanstack/react-router";
import { School, Building2, Landmark, PiggyBank, GraduationCap, Home, Users } from "lucide-react";
import { FunderSnapshot } from "@/components/funders/FunderSnapshot";
import { FundingPlan } from "@/components/funders/FundingPlan";
import { HowToStart } from "@/components/funders/HowToStart";
import { WorkshopTargets } from "@/components/funders/Results";
import { InKindThermometer } from "@/components/site/InKindThermometer";
import { SHOW_FINANCIALS } from "@/config";
import { seo } from "@/lib/seo";
import { Card, GoldNotice, H2, PageHero, Photo, Section } from "@/components/site/ui";
import { IN_KIND_OFFER, PartnerForm } from "@/components/site/site-forms";
import { Partnerships } from "@/components/programs/Partnerships";
import { PHOTOS } from "@/content/photos";

export const Route = createFileRoute("/partner")({
  validateSearch: (search: Record<string, unknown>): { offer?: "in-kind" } =>
    search["offer"] === "in-kind" ? { offer: "in-kind" } : {},
  head: () =>
    seo(
      "/partner",
      "Partner With a Baltimore Youth Financial Literacy Nonprofit",
      "Fund or partner with BGWYP, a Baltimore youth financial literacy nonprofit: funder snapshot, partnership levels, and in-kind needs.",
    ),
  component: Partner,
});

const TYPES = [
  { i: School, t: "Schools" },
  { i: Building2, t: "Employers" },
  { i: Landmark, t: "Banks" },
  { i: PiggyBank, t: "Credit Unions" },
  { i: GraduationCap, t: "Colleges" },
  {
    i: Home,
    t: "Housing Organizations",
    d: "Community development corporations, land trusts, and housing counselors",
  },
  { i: Users, t: "Community Groups" },
];

function Partner() {
  const { offer } = Route.useSearch();
  return (
    <>
      <PageHero title="Partner With Us" intro="Fund or partner with a Baltimore youth nonprofit." />
      <Section className="py-10 md:py-12">
        <GoldNotice>
          <p className="text-lg">
            Partnerships and sponsorships open once our Maryland charitable-solicitation
            registration is complete. Until then, introduce yourself below.
          </p>
        </GoldNotice>
      </Section>
      <Section tone="dark" id="in-kind" labelledBy="in-kind-h" className="scroll-mt-26">
        <InKindThermometer />
      </Section>
      <FunderSnapshot />
      <HowToStart />
      <Section labelledBy="where-h">
        <H2 id="where-h">Workshop targets</H2>
        <WorkshopTargets />
      </Section>
      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <p className="text-lg">
            Specific offers help most, like six sector shadows, a meeting room, or a guest session.
            We can send a template commitment letter.
          </p>
          <Photo
            src={PHOTOS.planning.src}
            alt={PHOTOS.planning.alt}
            width={PHOTOS.planning.width}
            height={PHOTOS.planning.height}
            className="rounded-xl"
          />
        </div>
      </Section>
      <section className="band-dark px-5 py-12" aria-label="Partner types">
        <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-8">
          {TYPES.map(({ i: I, t, d }) => (
            <li key={t} className="flex flex-col items-center gap-2">
              <span className="icon-ring text-gold">
                <I aria-hidden />
              </span>
              <span>{t}</span>
              {d ? <p className="max-w-xs text-center text-sm text-ink-muted">{d}</p> : null}
            </li>
          ))}
        </ul>
      </section>
      {SHOW_FINANCIALS ? <FundingPlan /> : null}
      <Partnerships />
      <Section tone="paper" id="inquiry" labelledBy="inquiry-h" className="scroll-mt-26">
        <div className="mx-auto max-w-3xl">
          <H2 id="inquiry-h">Introduce yourself</H2>
          <Card className="mt-6">
            <PartnerForm presetOffer={offer === "in-kind" ? IN_KIND_OFFER : ""} />
          </Card>
        </div>
      </Section>
    </>
  );
}
