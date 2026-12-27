import { DOWNLOADS, FUNDING, ORG, isPlaceholder } from "@/config";
import { money, share } from "@/lib/format";
import { docHref } from "@/lib/public-docs";
import { H2, Section } from "@/components/site/ui";

const cell = "py-3 text-right align-top";
const budgetSummary = DOWNLOADS[2];
const budgetHref = docHref(budgetSummary.file);

export function FinancialTransparency() {
  return (
    <Section id="financials" tone="paper" labelledBy="financials-h" className="scroll-mt-26">
      <H2 id="financials-h">Financial Transparency</H2>
      <div className="mt-8 rounded-xl border bg-card p-5 shadow-card md:p-8">
        <table className="w-full border-collapse text-left">
          <caption className="mb-3 text-left font-display text-lg font-semibold text-gold-deep">
            Year 1 operating budget
          </caption>
          <thead>
            <tr className="border-b-2 border-gold">
              <th scope="col" className="py-3 pr-3">
                Line
              </th>
              <th scope="col" className="py-3 pr-3 text-right">
                Amount
              </th>
              <th scope="col" className="py-3 text-right">
                Share
              </th>
            </tr>
          </thead>
          <tbody>
            {FUNDING.budget.map(({ name, amount }) => (
              <tr key={name} className="border-b border-border">
                <th scope="row" className="py-3 pr-3 font-normal">
                  {name}
                </th>
                <td className={`${cell} pr-3`}>{money(amount)}</td>
                <td className={cell}>{share(amount, FUNDING.operating).toFixed(1)}%</td>
              </tr>
            ))}
            <tr className="border-b-2 border-gold font-semibold">
              <th scope="row" className="py-3 pr-3">
                Total operating
              </th>
              <td className={`${cell} pr-3`}>{money(FUNDING.operating)}</td>
              <td className={cell}>100%</td>
            </tr>
            <tr>
              <th scope="row" className="py-3 pr-3 font-normal">
                Operating reserve ({Math.round(share(FUNDING.reserve, FUNDING.operating))}%)
              </th>
              <td className={`${cell} pr-3`}>{money(FUNDING.reserve)}</td>
              <td className={cell}>
                <span aria-hidden>—</span>
                <span className="sr-only">Not part of the operating budget</span>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted-foreground">
          The reserve is spent only if the Board votes to use it.
        </p>
        {budgetHref ? (
          <p className="mt-4">
            <a
              href={budgetHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              {budgetSummary.label}
            </a>
          </p>
        ) : null}
      </div>
      <div className="mt-8 max-w-3xl space-y-4">
        <p className="font-semibold">
          About {money(FUNDING.perYouth)} per young person for the full program year.
        </p>
        <p>
          Our fiscal year is {ORG.fiscalYear}. We are new and have not filed a Form 990 yet. Once
          filed, it will be posted here with an annual financial summary.
        </p>
        <p>
          {isPlaceholder(ORG.fiscalSponsor)
            ? "We do not currently have a fiscal sponsor. If you require 501(c)(3) status today, talk with us about timing and structure."
            : `Fiscal sponsor: ${ORG.fiscalSponsor}.`}
        </p>
        <p>Our first annual report will follow our first full program year (2027–2028).</p>
        <p>
          The Finance Committee, chaired by our Treasurer, reviews financial reports at each Board
          meeting.
        </p>
      </div>
    </Section>
  );
}
