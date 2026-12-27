import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Mail, Mailbox, Phone, Facebook, Linkedin } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, FACEBOOK_URL, LINKEDIN_URL, MAILING_ADDRESS_LINE } from "@/config";
import { PhoneLink } from "@/components/site/Contactish";
import { seo } from "@/lib/seo";
import { Card, PageHero, Photo, Section } from "@/components/site/ui";
import { ContactForm } from "@/components/site/site-forms";
import { PHOTOS } from "@/content/photos";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) =>
    search["topic"] === "safety" ? { topic: "safety" as const } : {},
  head: () =>
    seo(
      "/contact",
      "Contact",
      `Contact Building Generational Wealth Youth Program, Inc. in Baltimore, Maryland: ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`,
    ),
  component: Contact,
});

function Contact() {
  const { topic } = Route.useSearch();
  return (
    <>
      <PageHero title="Contact" intro="Building Generational Wealth Youth Program, Inc." />
      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <div>
            <Photo src={PHOTOS.contact.src} alt={PHOTOS.contact.alt} width={PHOTOS.contact.width} height={PHOTOS.contact.height} className="mb-6 rounded-xl" />
            <address className="space-y-5 not-italic">
            <p className="flex items-center gap-4"><span className="icon-ring"><MapPin aria-hidden /></span>Based in Baltimore, Maryland</p>
            <p className="flex items-center gap-4"><span className="icon-ring shrink-0"><Mailbox aria-hidden /></span><span>Mailing address: {MAILING_ADDRESS_LINE}</span></p>
            <p className="flex items-center gap-4"><span className="icon-ring"><Mail aria-hidden /></span><a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-gold-deep underline">{CONTACT_EMAIL}</a></p>
              <p className="flex items-center gap-4">
                <span className="icon-ring">
                  <Phone aria-hidden />
                </span>
                <PhoneLink />
              </p>
              <p className="flex items-center gap-4">
                <span className="icon-ring">
                  <Facebook aria-hidden />
                </span>
                <a
                  href={FACEBOOK_URL}
                  className="font-semibold text-gold-deep underline"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="BGWYP on Facebook"
                >
                  Facebook
                </a>
              </p>
              <p className="flex items-center gap-4">
                <span className="icon-ring">
                  <Linkedin aria-hidden />
                </span>
                <a
                  href={LINKEDIN_URL}
                  className="font-semibold text-gold-deep underline"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="BGWYP on LinkedIn"
                >
                  LinkedIn
                </a>
              </p>
            </address>
          </div>
          <Card><ContactForm presetTopic={topic === "safety" ? "Safety concern" : ""} /></Card>
        </div>
      </Section>
    </>
  );
}
