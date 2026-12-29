import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Gift,
  Armchair,
  Briefcase,
  HeartHandshake,
  Share2,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import { SHOW_DONATE } from "@/config";
import { seo } from "@/lib/seo";
import { Card, H2, PageHero, Photo, Section } from "@/components/site/ui";
import { AudienceChoice } from "@/components/site/AudienceChoice";
import { InterestForm, InvolvementForm, ProgramUpdatesForm, VolunteerForm } from "@/components/site/site-forms";
import { PHOTOS } from "@/content/photos";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const actionBtn =
  "btn btn-gold mt-4 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold-deep";

export const Route = createFileRoute("/get-involved")({
  head: () =>
    seo(
      "/get-involved",
      "Get Involved",
      "Give, sponsor a seat, host a sector shadow, mentor, refer a family, or partner with BGWYP in Baltimore.",
    ),
  component: GetInvolved,
});

function GetInvolved() {
  const cards: {
    i: LucideIcon;
    t: string;
    d: string;
    label: string;
    interest?: string;
    to?: "/donate" | "/get-involved" | "/partner";
    hash?: "notify" | "updates";
  }[] = [
    {
      i: Gift,
      t: "Give",
      d: "Giving isn't open yet. Join the list and we'll tell you when it opens.",
      to: SHOW_DONATE ? "/donate" : "/get-involved",
      hash: SHOW_DONATE ? "notify" : "updates",
      label: "Notify me when giving opens →",
    },
    {
      i: Armchair,
      t: "Sponsor a seat or a facilitator",
      d: "Sponsor a young person's full year or a summer facilitator. Sponsorships open soon.",
      interest: "Sponsor a seat or a facilitator",
      label: "Ask about sponsoring",
    },
    {
      i: Briefcase,
      t: "Host a sector shadow",
      d: "Welcome small groups to see your work. We train and accompany our young people, and you will never be alone with one.",
      interest: "Host a sector shadow",
      label: "Offer a shadow",
    },
    {
      i: HeartHandshake,
      t: "Mentor or volunteer",
      d: "Open after screening and training.",
      interest: "Mentor or volunteer",
      label: "Apply to mentor or volunteer",
    },
    {
      i: Share2,
      t: "Refer a family",
      d: "Share the interest list with families of young people ages 11 to 24.",
      interest: "Refer a family",
      label: "Refer a family",
    },
    {
      i: Handshake,
      t: "Join as a partner",
      d: "Schools, employers, banks, credit unions, colleges, housing organizations, and community groups. See the Partner page.",
      interest: "Join as a partner",
      label: "Partner with us",
    },
  ];
  return (
    <>
      <PageHero title="Get Involved" intro="Ways to help, with safe options clearly marked." />
      <AudienceChoice />
      <Section id="updates" tone="paper" labelledBy="updates-h" className="scroll-mt-32">
        <div className="mx-auto max-w-3xl">
          <H2 id="updates-h">Get program updates</H2>
          <Card className="mt-6">
            <ProgramUpdatesForm />
          </Card>
        </div>
      </Section>
      <Section>
        <p className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/partner" className="font-semibold text-gold-deep underline">
            Partner
          </Link>
          <Link to="/surveys" className="font-semibold text-gold-deep underline">
            Surveys
          </Link>
        </p>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ i: I, t, d, to, hash, interest, label }) => (
            <li key={t}>
              <Card className="flex h-full flex-col">
                <span className="icon-ring">
                  <I aria-hidden />
                </span>
                <h2 className="mt-4 text-xl normal-case tracking-normal text-gold-deep">{t}</h2>
                <p className="mt-2">{d}</p>
                <div className="mt-auto">
                  {to && hash ? (
                    <Link to={to} hash={hash} className={actionBtn} aria-label={`${label}: ${t}`}>
                      {label}
                    </Link>
                  ) : (
                    <InquireButton interest={interest ?? t} label={label} />
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="paper" id="volunteer" labelledBy="vol-h">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <Photo
            src={PHOTOS.writing.src}
            alt={PHOTOS.writing.alt}
            width={PHOTOS.writing.width}
            height={PHOTOS.writing.height}
            className="rounded-xl"
          />
          <div>
            <H2 id="vol-h">Mentor or volunteer</H2>
            <Card className="mt-6">
              <VolunteerForm />
            </Card>
            <p className="mt-4 text-muted-foreground">
              Everyone who works with young people completes a background check, safeguarding
              training, and signs our Code of Conduct. Applying does not guarantee a role.
            </p>
          </div>
        </div>
      </Section>
      <Section id="interest" labelledBy="int-h">
        <div className="mx-auto max-w-3xl">
          <H2 id="int-h">For families</H2>
          <Card className="mt-6">
            <InterestForm />
          </Card>
          <p className="mt-4 text-muted-foreground">
            We'll email you when enrollment details are announced.
          </p>
        </div>
      </Section>
    </>
  );
}

function InquireButton({ interest, label }: { interest: string; label: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className={actionBtn} aria-label={`${label}: ${interest}`}>
          {label}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto bg-paper">
        <DialogHeader>
          <DialogTitle className="pr-8 text-left text-xl normal-case tracking-normal text-gold-deep">
            {interest}
          </DialogTitle>
          <DialogDescription className="text-left">
            Share your name, email, and organization. The type of interest is filled in from
            the option you chose.
          </DialogDescription>
        </DialogHeader>
        <InvolvementForm interest={interest} />
      </DialogContent>
    </Dialog>
  );
}
