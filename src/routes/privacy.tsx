import { createFileRoute, Link } from "@tanstack/react-router";
import { CONTACT_EMAIL, RETENTION_REVIEWED } from "@/config";
import { MailingAddress, PhoneLink } from "@/components/site/Contactish";
import { seo } from "@/lib/seo";
import { PageHero, Section, T } from "@/components/site/ui";

const heading = "text-xl text-gold-deep normal-case tracking-normal";
const link = "font-semibold text-gold-deep underline";
const list = "list-disc space-y-2 pl-6";

// Approved by the owner on December 26, 2026. Legal review is still to come.
// The automatic deletions are in drizzle/migrations/0005_retention_cleanup.sql. Change both together.
const RETENTION = [
  ["Contact messages", "Deleted automatically 2 years after they're received."],
  [
    "Interest list",
    "Deleted automatically 2 years after sign-up, or sooner if you ask to be removed.",
  ],
  [
    "Get updates sign-ups",
    "Deleted automatically 2 years after sign-up, or sooner if you ask to be removed.",
  ],
  ["Volunteer applications", "Deleted automatically after 2 years."],
  ["Partner inquiries", "Deleted automatically after 3 years."],
  [
    "Giving-notification list",
    "Kept until giving opens plus 1 year, and deleted automatically no later than 3 years after sign-up.",
  ],
  [
    "Safety and safeguarding reports",
    "Kept at least 7 years, or longer if law or our insurer requires; reviewed by hand before deletion.",
  ],
  [
    "Survey responses (Jotform)",
    "Raw responses deleted after 2 years; de-identified summaries kept (reviewed each July).",
  ],
  [
    "Chat",
    "Not saved in BGWYP's database. Processed by Anthropic to generate replies (see Chat assistant).",
  ],
  [
    "Server logs",
    "Kept by our hosting provider according to its settings, generally no more than 12 months.",
  ],
] as const;

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo(
      "/privacy",
      "Privacy Policy",
      "How Building Generational Wealth Youth Program collects, uses, and protects information submitted through this site.",
    ),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" intro="Building Generational Wealth Youth Program, Inc." />
      <Section>
        <div className="mx-auto max-w-3xl space-y-6">
          <p className="text-sm text-muted-foreground">
            Effective date: October 21, 2026. Last updated: December 27, 2026.
          </p>
          <p>
            Building Generational Wealth Youth Program, Inc. (“BGWYP,” “we,” “us”) is a Maryland
            nonprofit corporation that provides financial education, career readiness, and mentoring
            for Baltimore young people. This Privacy Policy explains what information we collect
            through bgwyp.org (the “Site”), how we use it, and the choices you have.
          </p>

          <h2 className={heading}>Information we collect</h2>
          <p>
            <span className="font-semibold">Information you give us.</span> When you use a form on
            the Site, we collect what you enter:
          </p>
          <ul className={list}>
            <li>
              <span className="font-semibold">Contact form:</span> name, email, optional phone,
              topic, and message.
            </li>
            <li>
              <span className="font-semibold">Interest list:</span> parent or guardian name, email,
              optional phone, ZIP code, the young person’s age range, which program phases they can
              join, and how you heard about us. We do not ask for the young person’s name or other
              personal details. Young adults ages 18 to 24 may sign up for themselves.
            </li>
            <li>
              <span className="font-semibold">Get updates form:</span> email and which option
              describes you: parent or guardian, young adult 18 or older, or school or community
              group. We use this to send program updates.
            </li>
            <li>
              <span className="font-semibold">Giving-notification form:</span> email and whether you
              are interested in sponsoring.
            </li>
            <li>
              <span className="font-semibold">Volunteer application:</span> name, email, optional
              phone, ZIP code, how you would like to help, availability, and why you want to
              volunteer.
            </li>
            <li>
              <span className="font-semibold">Partner inquiry:</span> organization, contact name,
              title, email, optional phone, partner type, what you could offer, partnership level,
              and your message.
            </li>
          </ul>
          <p>
            <span className="font-semibold">Surveys.</span> Our Student, Parent and Guardian,
            Business Partner, and Community surveys are hosted by Jotform, a third-party service.
            The Student Survey is designed so students do not enter their name or contact
            information. Jotform’s own privacy policy applies to information you submit through its
            forms.
          </p>
          <p>
            <span className="font-semibold">Information collected automatically.</span> Like most
            websites, our hosting and technology providers may automatically receive basic technical
            information, such as your IP address, browser type, and the pages you visit, to deliver
            and secure the Site. The fonts on this Site are served from bgwyp.org. We do not use
            advertising or tracking cookies.
          </p>

          <h2 className={heading}>Chat assistant</h2>
          <p>
            The Site includes a chat assistant that answers questions using the information
            published on bgwyp.org. A message you type is sent to our server so a reply can be
            generated. Your messages are sent to Anthropic, PBC, which provides the AI model, to
            generate the reply. Anthropic deletes these messages within 30 days, unless it needs to
            keep them longer to enforce its usage rules or follow the law. Messages flagged for
            breaking those rules may be kept for up to 2 years. BGWYP does not save chat transcripts
            in its database. Do not enter sensitive personal information, including a young person’s
            name, health details, or a safety report. Use the Contact form for a safety concern.
          </p>

          {/* TODO(BGWYP): legal review */}
          {/* TODO(BGWYP): confirm */}
          <h2 className={heading}>Analytics</h2>
          <p>
            We do not use a separate analytics product on this Site. Our hosting provider may still
            keep basic technical logs, such as IP address and pages requested, to deliver and secure
            the Site.
          </p>

          <h2 className={heading}>How we use information</h2>
          <p>We use the information we collect to:</p>
          <ul className={list}>
            <li>Respond to your messages and requests</li>
            <li>Contact families about enrollment and program updates</li>
            <li>Review volunteer applications and partnership inquiries</li>
            <li>Understand community needs and improve our programs</li>
            <li>Keep the Site secure and working properly</li>
            <li>Meet legal and reporting obligations</li>
          </ul>

          <h2 className={heading}>How we share information</h2>
          <p>
            <span className="font-semibold">
              We do not sell, rent, or trade your personal information.
            </span>{" "}
            We share information only:
          </p>
          <ul className={list}>
            <li>
              <span className="font-semibold">With service providers</span> that help us run the
              Site and our programs, including Web3Forms (delivers form submissions to our email),
              Supabase (stores form submissions securely), Jotform (hosts our surveys), Anthropic
              (Claude, for the chat assistant), and our website hosting provider. They may use your
              information only to provide services to us.
            </li>
            <li>
              <span className="font-semibold">When required by law,</span> or to protect the safety
              of young people, our participants, or others.
            </li>
            <li>
              <span className="font-semibold">With your permission.</span>
            </li>
          </ul>
          <p>
            Survey results may be shared publicly or with funders only in summary form, without
            identifying anyone.
          </p>

          <h2 className={heading}>Children and young people</h2>
          <p>BGWYP serves young people ages 11 to 24, and protecting them is our first priority.</p>
          <p>
            BGWYP serves young people ages 11–24. We don't knowingly collect personal information
            from children under 13 online without a parent's or guardian's consent, and we follow
            the Children's Online Privacy Protection Act (COPPA). Parents and guardians can contact{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
              {CONTACT_EMAIL}
            </a>{" "}
            to review or delete information about their child.
          </p>
          <ul className={list}>
            <li>
              We do not knowingly collect personal information online from children under 13. Our
              Interest List collects information from parents and guardians, not from children.
            </li>
            <li>
              The Student Survey does not ask for names or contact information. We ask that students
              under 13 complete it with a parent’s or guardian’s permission.
            </li>
            <li>
              If you believe a child under 13 has given us personal information, contact us and we
              will delete it.
            </li>
            <li>
              Information collected during program participation, such as enrollment forms and media
              consent, is handled under our separate enrollment and safeguarding policies. See{" "}
              <Link to="/safety" className={link}>
                How We Protect Young People.
              </Link>
            </li>
          </ul>

          <h2 className={heading}>How we protect information</h2>
          <p>
            We use reasonable administrative and technical safeguards, and we limit access to people
            who need it to do their work for BGWYP. No method of transmitting or storing information
            online is completely secure, so we cannot guarantee absolute security.
          </p>
          {/* TODO(BGWYP): legal review */}
          <p>
            If a breach of personal information requires notice under Maryland law, we will notify
            the people affected as the law requires.
          </p>

          <h2 className={heading}>How long we keep information</h2>
          <p>
            We keep information only as long as needed for the purposes described here, or as
            required by law. You can ask us to delete your information at any time.
          </p>
          {/* TODO(BGWYP): legal review */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="mb-2 text-left font-semibold">
                How long each kind of information is kept
              </caption>
              <thead>
                <tr>
                  <th className="border-b py-2 pr-4">Information</th>
                  <th className="border-b py-2">Kept for</th>
                </tr>
              </thead>
              <tbody>
                {RETENTION.map(([kind, period]) => (
                  <tr key={kind}>
                    <td className="border-b py-2 pr-4 align-top">{kind}</td>
                    <td className="border-b py-2 align-top">{period}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Automatic deletion covers the copy saved in our database. Form submissions are also
            emailed to us, and those emails are not deleted automatically.
          </p>
          <p>
            To be removed from any list sooner, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <p className="text-sm text-muted-foreground">
            These periods will be reviewed with legal counsel.{" "}
            <T>{`Retention periods last reviewed ${RETENTION_REVIEWED}.`}</T>
          </p>

          <h2 className={heading}>Your choices</h2>
          <p>You may:</p>
          <ul className={list}>
            <li>Ask to see, correct, or delete the information we hold about you</li>
            <li>Unsubscribe from our emails using the link in any message, or by contacting us</li>
            <li>Choose not to submit a form or survey</li>
          </ul>
          <p>
            To make a request, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
              {CONTACT_EMAIL}
            </a>
            . We will respond within 30 days.
          </p>

          <h2 className={heading}>Links to other websites</h2>
          <p>
            The Site may link to other websites, such as Jotform surveys or partner organizations.
            Their privacy practices are governed by their own policies.
          </p>

          <h2 className={heading}>Changes to this policy</h2>
          {/* TODO(BGWYP): legal review */}
          <p>
            We may update this Privacy Policy from time to time. When we do, we post the update date
            on this page and announce material changes by email to people on our lists.
          </p>

          <h2 className={heading}>Contact us</h2>
          <p>
            Building Generational Wealth Youth Program, Inc.
            <br />
            <MailingAddress />
            <br />
            Email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
              {CONTACT_EMAIL}
            </a>
            <br />
            Phone: <PhoneLink className={link} />
          </p>
        </div>
      </Section>
    </>
  );
}
