import { Card, H2, Photo, Section } from "@/components/site/ui";
import { ShareButton } from "@/components/site/ShareButton";
import { WorkshopForm } from "@/components/site/site-forms";
import { SITE_URL } from "@/config";
import {
  WORKSHOPS,
  WORKSHOP_AGES,
  WORKSHOP_DATES,
  WORKSHOP_LOCATION,
  WORKSHOP_MAPS_URL,
  WORKSHOP_SEATS,
  WORKSHOP_SNOW_DATE,
  WORKSHOP_TIME,
} from "@/content/workshops";
import { workshopShareText, workshopShareUrl } from "@/lib/share";

export function WorkshopLocationLink({ className }: { className?: string }) {
  return (
    <a
      href={WORKSHOP_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? "font-semibold text-gold-deep underline"}
    >
      {WORKSHOP_LOCATION}
    </a>
  );
}

export function Workshops() {
  return (
    <Section id="workshops" tone="paper" labelledBy="workshops-h">
      <H2 id="workshops-h">Money &amp; Careers Workshops</H2>
      <p className="mt-4 max-w-3xl text-lg">
        These workshops are free for Baltimore teens ages {WORKSHOP_AGES}. Come to one or all three.
        They are separate from the Summer Accelerator and School-Year Program.
      </p>
      <p className="mt-4 max-w-3xl text-lg">
        We meet on three Saturdays: {WORKSHOP_DATES}. Each workshop runs from {WORKSHOP_TIME} and
        has {WORKSHOP_SEATS} seats. We meet at <WorkshopLocationLink />.
      </p>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {WORKSHOPS.map((w) => (
          <li key={w.title} id={w.id} className="flex scroll-mt-32">
            <Card className="flex h-full w-full flex-col overflow-hidden p-0">
              <Photo src={w.image} alt={w.alt} width={1200} height={600} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl text-gold-deep">{w.title}</h3>
                <p className="mt-2 font-semibold">{w.date}</p>
                <p>{WORKSHOP_TIME}</p>
                <p>
                  Location: <WorkshopLocationLink />
                </p>
                <p className="mt-3">{w.text}</p>
                <div className="mt-auto pt-6">
                  <ShareButton
                    title={w.title}
                    text={workshopShareText(w.title, w.date, WORKSHOP_AGES, WORKSHOP_TIME)}
                    url={workshopShareUrl(w.id, SITE_URL)}
                  />
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <span className="font-semibold">Snow date:</span> {WORKSHOP_SNOW_DATE}.
      </p>
      <Card className="mx-auto mt-10 max-w-3xl">
        <WorkshopForm />
      </Card>
    </Section>
  );
}
