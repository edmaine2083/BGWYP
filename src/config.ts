// All editable site settings live here.
export const DONATIONS_ENABLED = false;
export const ENROLLMENT_OPEN = false;
/** While false, /donate forwards to the updates sign-up on Get Involved and nothing links to it. */
export const SHOW_DONATE: boolean = false;
/**
 * Budget, Year 1 goal and funding targets across the site, including the chat. Set to true to show them again,
 * and first fill in FUNDING below and add the current PDFs to public/docs/.
 */
export const SHOW_FINANCIALS: boolean = false;
/** Floating site assistant. It also stays hidden until the server has an AI key. */
export const CHAT_ENABLED = true;
export const DONATION_URL = "";
export const LOGO_SRC = "/bgwyp-logo.jpg";
export const CONTACT_EMAIL = "info@bgwyp.org";
/** The one public phone number. Links and structured data are built from it. */
export const CONTACT_PHONE = "240-248-7658";
export const CONTACT_PHONE_HREF = `tel:+1${CONTACT_PHONE.replace(/\D/g, "")}`;
/** Where mail is sent. Workshops meet somewhere else: see src/content/workshops.ts. */
export const MAILING_ADDRESS = {
  street: "306 W Redwood St, #4192",
  city: "Baltimore",
  state: "MD",
  zip: "21201",
} as const;
export const MAILING_ADDRESS_LINE = `${MAILING_ADDRESS.street}, ${MAILING_ADDRESS.city}, ${MAILING_ADDRESS.state} ${MAILING_ADDRESS.zip}`;
/** Web3Forms access key for info@bgwyp.org. Public by design: it only routes form emails to that inbox. */
export const WEB3FORMS_ACCESS_KEY = "91eb5252-5ae9-41eb-98c3-d87d642c86c9";
export const FACEBOOK_URL = "https://www.facebook.com/bgwyp";
export const LINKEDIN_URL = "https://www.linkedin.com/company/bgwyp/";
export const SITE_URL = "https://www.bgwyp.org";
/** BGWYP Money, the free learning app. Leave empty to take its links off the site. */
export const APP_URL: string = "https://app.bgwyp.org";

/** Organization facts shown to funders. Values in [BRACKETS] show as placeholders until replaced. */
export const ORG = {
  legalName: "Building Generational Wealth Youth Program, Inc.",
  status: "Maryland nonprofit corporation; 501(c)(3) application pending",
  incorporated: "July 9, 2026",
  incorporatedISO: "2026-07-09",
  ein: "42-3832933",
  uei: "LQS7B5Y1JDU6",
  ueiNote: "UEI assigned; full SAM entity registration in progress",
  fiscalYear: "July 1–June 30",
  /** Fill this in only if BGWYP signs with a fiscal sponsor. The Financials section then names it. */
  fiscalSponsor: "[FISCAL SPONSOR NAME]",
  ages: "11–24",
  cohortSize: 60,
  cohortLaunch: "June 2027",
} as const;

export const ORG_IDS = `EIN: ${ORG.ein} · SAM.gov UEI: ${ORG.uei}`;

/** "Fund the Pathway" appeal video on the Donate page. To show it again, put its three files back in public/video/. */
export const FUND_VIDEO = {
  show: false,
  title: "Fund the Pathway",
  src: "/video/fund-the-pathway-720.mp4",
  captions: "/video/fund-the-pathway.en.vtt",
  poster: "/video/fund-the-pathway-poster.avif",
} as const;

/** Year 1 money, in dollars. Left at zero while SHOW_FINANCIALS is false, since this file ships to the browser. */
export const FUNDING = {
  goal: 0,
  operating: 0,
  reserve: 0,
  perYouth: 0,
  budget: [] as { name: string; amount: number }[],
  /** Targets, not commitments. */
  plan: [] as { name: string; target: number }[],
};

/** Most BGWYP will take in partnership payments for the year, all levels combined, in dollars. */
export const PARTNERSHIP_CAP = 50000;

/** In-kind support. Update from the In-Kind Support Tracker (Summary tab) at least monthly. Values are estimates. */
export const IN_KIND = {
  asOf: "2026-12-26",
  goal: 100000, // 2027 in-kind goal ($)
  pledged: 40417, // confirmed or pledged, not declined ($)
  received: 0, // delivered so far ($)
  pledgeCount: 16,
  categories: [
    { name: "Professional services and volunteer time", pledged: 39469, goal: 70000 },
    { name: "Space and venues", pledged: 948, goal: 26000 },
    { name: "Technology and supplies", pledged: 0, goal: 2500 },
    { name: "Food and transportation", pledged: 0, goal: 1500 },
  ],
  needs: [
    "A Summer Accelerator site for summer 2027 (rec center, school or campus space)",
    "Meeting rooms for September–May sessions",
    "Refurbished laptops for budgeting and job-search lessons",
    "Snacks, lunches and bus passes for Saturday workshops",
    "Pro bono legal review and volunteer CPA/bookkeeping support",
    "Speakers and screened mentors from Baltimore employers",
  ],
} as const;

/** Minutes each survey takes, shown as "About 5 minutes". */
export const SURVEY_MINUTES = { student: 5, parent: 5, business: 5, community: 5 } as const;

/** When the owner last reviewed the retention periods on the privacy page. */
export const RETENTION_REVIEWED = "December 26, 2026";

/** PDFs in public/docs/. A link appears on the site only once the file with this exact name is there. */
export const DOWNLOADS = [
  { label: "Partnership levels (PDF)", file: "BGWYP_Partnership_Levels.pdf" },
  { label: "Capability statement (PDF)", file: "BGWYP_Capability_Statement.pdf" },
  { label: "Year 1 budget summary (PDF)", file: "BGWYP_Year1_Budget_Summary.pdf" },
] as const;
export const POLICY_DOCS = [
  { label: "Bylaws", file: "BGWYP_Bylaws.pdf" },
  { label: "Conflict-of-interest policy", file: "BGWYP_Conflict_of_Interest_Policy.pdf" },
  { label: "Related-party policy", file: "BGWYP_Related_Party_Policy.pdf" },
  { label: "Safeguarding policy", file: "BGWYP_Safeguarding_Policy.pdf" },
] as const;

/** Header and hero notify button. Giving is not open, so this opens the email list. */
export const SUPPORT_HREF = !SHOW_DONATE
  ? "/get-involved#updates"
  : DONATIONS_ENABLED
    ? "/donate"
    : "/donate#notify";

export const isPlaceholder = (v: string) => v.startsWith("[") && v.endsWith("]");
