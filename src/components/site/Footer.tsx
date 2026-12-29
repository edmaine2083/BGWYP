import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin } from "lucide-react";
import { APP_URL, CONTACT_EMAIL, FACEBOOK_URL, LINKEDIN_URL, LOGO_SRC, ORG_IDS } from "@/config";
import { MailingAddress, PhoneLink } from "./Contactish";
import { MORE_LINKS } from "./Header";
import { Picture } from "./Picture";

const SOCIAL = [
  { href: FACEBOOK_URL, label: "BGWYP on Facebook", icon: Facebook },
  { href: LINKEDIN_URL, label: "BGWYP on LinkedIn", icon: Linkedin },
];

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/workshops", label: "Workshops" },
  { to: "/get-involved", label: "Get Involved" },
  { to: "/partner", label: "Partner With Us" },
  { to: "/why-it-matters", label: "Why it matters" },
  { to: "/surveys", label: "Surveys" },
  { to: "/safety", label: "Safety" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="band-dark border-t border-gold/30 px-5 pt-14 pb-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 xl:grid-cols-3">
        <div>
          <Picture
            src={LOGO_SRC}
            widths={[160, 320, 480]}
            sizes="160px"
            alt="BGWYP logo"
            width={160}
            height={160}
            loading="lazy"
            className="h-40 w-40"
          />
          <p className="mt-4 font-display text-gold">Educate. Empower. Elevate. Build Legacies.</p>
          <ul className="mt-4 flex gap-3">
            {SOCIAL.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-gold text-gold hover:text-gold-light"
                >
                  <Icon aria-hidden className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-base text-gold">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-ink-muted">
            {FOOTER_LINKS.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-gold-light">{n.label}</Link>
              </li>
            ))}
            {MORE_LINKS.map((n) => (
              <li key={n.label}>
                <Link
                  to={n.to}
                  {...("hash" in n ? { hash: n.hash } : {})}
                  className="hover:text-gold-light"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            {APP_URL && (
              <li>
                <a href={APP_URL} className="hover:text-gold-light">Money App</a>
              </li>
            )}
          </ul>
        </nav>
        <address className="not-italic text-ink-muted">
          <h2 className="text-base text-gold">Contact</h2>
          <p className="mt-4"><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold-light">{CONTACT_EMAIL}</a></p>
          <p>
            <PhoneLink className="hover:text-gold-light" />
          </p>
          <p>
            <MailingAddress />
          </p>
        </address>
      </div>
      <div className="gold-rule mx-auto my-8 max-w-6xl" />
      <div className="mx-auto max-w-6xl space-y-4 text-sm text-ink-muted">
        <p>
          © 2026 Building Generational Wealth Youth Program, Inc. Building Generational Wealth Youth
          Program, Inc. is a Maryland nonprofit corporation. Its application for federal 501(c)(3)
          tax-exempt status is pending. {ORG_IDS}.{" "}
          <span className="font-display text-gold">EDUCATE. EMPOWER. ELEVATE. BUILD LEGACIES.</span>
        </p>
        <p className="flex flex-wrap gap-4">
          <Link to="/privacy" className="hover:text-gold-light">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-gold-light">Terms</Link>
          <Link to="/safety" className="hover:text-gold-light">Safeguarding</Link>
        </p>
      </div>
    </footer>
  );
}
