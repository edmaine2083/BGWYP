import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { DONATIONS_ENABLED, DONATION_URL, FUNDING, ORG, SHOW_DONATE, SHOW_FINANCIALS, isPlaceholder } from "@/config";
import { InKindThermometer } from "@/components/site/InKindThermometer";
import { FundVideo } from "@/components/site/FundVideo";
import { money } from "@/lib/format";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Card, GoldNotice, PageHero, Section } from "@/components/site/ui";
import { NotifyForm } from "@/components/site/site-forms";

export const Route = createFileRoute("/donate")({
  beforeLoad: () => {
    if (!SHOW_DONATE) throw redirect({ to: "/get-involved", hash: "updates", statusCode: 307 });
  },
  head: () => seo("/donate", "Donate", "Help launch BGWYP's first full year for 60 Baltimore young people."),
  component: Donate,
});

const GOAL_TEXT = `Our Year 1 goal of ${money(FUNDING.goal)} covers a ${money(FUNDING.operating)} operating budget for ${ORG.cohortSize} young people plus a ${money(FUNDING.reserve)} operating reserve (10%).`;

const GIFTS = [
  ["$165", "A participant's workbook and materials"],
  ["$242", "A participant's meals and transportation"],
  ["Other", "Any amount helps"],
] as [string, string, ...string[]][];

function Donate() {
  const [pick, setPick] = useState("$165");
  return (
    <>
      <PageHero
        title="Help us launch."
        intro={
          DONATIONS_ENABLED
            ? SHOW_FINANCIALS
              ? GOAL_TEXT
              : `Help launch our first full year for ${ORG.cohortSize} Baltimore young people.`
            : "Giving is not open yet. No payment is collected on this page."
        }
      />
      <Section>
        <div className="mb-12">
          <FundVideo />
        </div>
        {SHOW_FINANCIALS ? (
          <p className="mx-auto max-w-xl text-lg">
            {GOAL_TEXT} About {money(FUNDING.perYouth)} per young person.
          </p>
        ) : null}
        {!DONATIONS_ENABLED ? (
          <div id="notify" className="mx-auto mt-8 max-w-xl scroll-mt-32">
            <GoldNotice>
              <p className="font-display text-xl text-gold-deep">Giving is not open yet. Join the list and we will email you when it opens.</p>
              <p className="mt-2">No payment is collected on this page.</p>
              <div className="mt-5"><NotifyForm /></div>
            </GoldNotice>
            <p className="mt-4">
              <Link to="/partner" className="font-semibold text-gold-deep underline">
                Interested in sponsoring? Talk with us on the Partner page →
              </Link>
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl">
            <fieldset>
              <legend className="font-display text-xl text-gold-deep">Choose a gift</legend>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {GIFTS.map(([amt, what]) => (
                  <label key={amt} className={cn("cursor-pointer rounded-xl border-2 bg-card p-5 shadow-card",
                    pick === amt ? "border-gold" : "border-border", amt === "$165" && "band-paper")}>
                    <input type="radio" name="gift" className="sr-only" checked={pick === amt} onChange={() => setPick(amt)} />
                    <span className="block font-display text-2xl text-gold-deep">{amt}</span>
                    <span className="mt-1 block text-sm">{what}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <Card className="mt-10">
              <h2 className="text-xl text-gold-deep">How to give</h2>
              {!isPlaceholder(DONATION_URL) && DONATION_URL && (
                <div className="mt-4">
                  <a href={DONATION_URL} className="btn btn-gold" rel="noopener">Give {pick !== "Other" ? pick : "now"}</a>
                </div>
              )}
              <p className="mt-4">Gifts are received by Building Generational Wealth Youth Program, Inc.</p>
              <GoldNotice className="mt-6 text-sm">
                Building Generational Wealth Youth Program, Inc. is a Maryland nonprofit corporation. Its application for federal 501(c)(3) tax-exempt status is pending. Deductibility of gifts depends on IRS approval; please consult your tax advisor. You will receive a written acknowledgment of your gift.
              </GoldNotice>
            </Card>
          </div>
        )}
      </Section>
      <Section tone="dark" id="in-kind" labelledBy="in-kind-h" className="scroll-mt-26">
        <InKindThermometer />
      </Section>
    </>
  );
}
