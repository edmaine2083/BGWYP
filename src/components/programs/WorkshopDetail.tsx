import { Link } from "@tanstack/react-router";
import { ShareButton } from "@/components/site/ShareButton";
import { Photo, Section } from "@/components/site/ui";
import {
  WORKSHOP_SNOW_DATE,
  WORKSHOP_TIME,
  workshopPageUrl,
  workshopShareText,
  type Workshop,
} from "@/content/workshops";
import { WorkshopLocationLink } from "./Workshops";

export function WorkshopDetail({ workshop }: { workshop: Workshop }) {
  return (
    <Section>
      <article className="mx-auto max-w-3xl">
        <Photo src={workshop.image} alt={workshop.alt} width={1200} height={600} />
        <h1 className="mt-8 text-3xl text-gold-deep md:text-4xl">{workshop.title}</h1>
        <p className="mt-4 font-semibold">{workshop.date}</p>
        <p>{WORKSHOP_TIME}</p>
        <p>
          Location: <WorkshopLocationLink />
        </p>
        <p className="mt-4 text-lg">{workshop.text}</p>
        <p className="mt-6">
          <span className="font-semibold">Snow date:</span> {WORKSHOP_SNOW_DATE}.
        </p>
        <p className="mt-3">Under 18? A parent or guardian signs up.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="/workshops#signup" className="btn btn-gold">
            Sign up free
          </a>
          <ShareButton
            title={workshop.title}
            text={workshopShareText(workshop)}
            url={workshopPageUrl(workshop)}
          />
        </div>
        <p className="mt-8">
          <Link to="/workshops" className="font-semibold text-gold-deep underline">
            All workshops
          </Link>
        </p>
      </article>
    </Section>
  );
}
