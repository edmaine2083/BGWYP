import { FUNDING } from "@/config";
import { money, share } from "@/lib/format";
import { H2, Section } from "@/components/site/ui";

export function FundingPlan() {
  return (
    <Section tone="paper" labelledBy="plan-h">
      <H2 id="plan-h">How Year 1 is funded (targets)</H2>
      <p className="mt-4 max-w-3xl text-lg">
        These are targets toward our {money(FUNDING.goal)} Year 1 goal, not commitments.
      </p>
      <table className="mt-8 w-full border-collapse text-left">
        <caption className="sr-only">
          Year 1 funding targets by source, out of {money(FUNDING.goal)}
        </caption>
        <thead>
          <tr className="border-b-2 border-gold">
            <th scope="col" className="py-3 pr-3">
              Source
            </th>
            <th scope="col" className="py-3 pr-3 text-right">
              Target
            </th>
            <th scope="col" className="py-3 text-right">
              Share
            </th>
          </tr>
        </thead>
        <tbody>
          {FUNDING.plan.map(({ name, target }) => {
            const part = share(target, FUNDING.goal);
            return (
              <tr key={name} className="border-b border-border">
                <th scope="row" className="w-full py-3 pr-3 font-medium">
                  {name}
                  <span
                    aria-hidden
                    className="mt-2 block h-2.5 overflow-hidden rounded-full bg-ink"
                  >
                    <span className="block h-full bg-gold" style={{ width: `${part}%` }} />
                  </span>
                </th>
                <td className="py-3 pr-3 text-right align-top">{money(target)}</td>
                <td className="py-3 text-right align-top">{Math.round(part)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Section>
  );
}
