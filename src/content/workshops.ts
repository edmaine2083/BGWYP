import { ORG, SITE_URL } from "@/config";

/** Winter workshop details. */
export const WORKSHOP_HOST = "Govans-Boundary United Methodist Church";
export const WORKSHOP_ADDRESS = "5210 York Road, Baltimore";
/** Names the host only as the place the workshops are held. */
export const WORKSHOP_LOCATION = `${WORKSHOP_HOST}, ${WORKSHOP_ADDRESS}`;
export const WORKSHOP_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=5210+York+Rd+Baltimore+MD";
export const WORKSHOP_TIME = "10:00 AM to 12:30 PM";
export const WORKSHOP_AGES = "14 to 18";
export const WORKSHOP_SEATS = 25;
export const WORKSHOP_DATES = "February 20, March 6 and March 13, 2027";
export const WORKSHOP_SNOW_DATE = "Saturday, March 20, 2027";
export const WORKSHOP_TOPIC = "Workshop sign-up";

export const WORKSHOPS = [
  {
    slug: "careers",
    path: "/workshops/careers",
    title: "What Careers Really Pay",
    date: "Saturday, February 20, 2027",
    day: "2027-02-20",
    short: "Feb. 20",
    text: "Compare college, the trades, and going straight to work by what each one costs and pays.",
    image: "/workshops/careers.jpg",
    alt: "Workshop flyer with a map of three paths: college, trades, and work.",
  },
  {
    slug: "budgeting",
    path: "/workshops/budgeting",
    title: "Budgeting and Setting Goals",
    date: "Saturday, March 6, 2027",
    day: "2027-03-06",
    short: "March 6",
    text: "Build a simple budget, put savings first, and set a money goal.",
    image: "/workshops/budgeting.jpg",
    alt: "Workshop flyer with a sample handwritten budget.",
  },
  {
    slug: "first-paycheck",
    path: "/workshops/first-paycheck",
    title: "Your First Paycheck",
    date: "Saturday, March 13, 2027",
    day: "2027-03-13",
    short: "March 13",
    text: "Read a pay stub line by line and see why take-home pay is less than gross pay.",
    image: "/workshops/first-paycheck.jpg",
    alt: "Workshop flyer with a sample pay stub.",
  },
] as const;

export type Workshop = (typeof WORKSHOPS)[number];
export type WorkshopSlug = Workshop["slug"];

export function workshopBySlug(slug: string): Workshop | undefined {
  return WORKSHOPS.find((workshop) => workshop.slug === slug);
}

export function workshopPageUrl(workshop: Workshop) {
  return `${SITE_URL}${workshop.path}`;
}

export function workshopImageUrl(workshop: Workshop) {
  return `${SITE_URL}${workshop.image}`;
}

/** Link-preview description. Date and time come from the shared workshop record. */
export function workshopPreviewDescription(workshop: Workshop) {
  return `Free for Baltimore teens ages ${WORKSHOP_AGES}. ${workshop.date}, ${WORKSHOP_TIME}.`;
}

export function workshopShareImage(workshop: Workshop) {
  return { url: workshopImageUrl(workshop), alt: workshop.alt };
}

/** Share-sheet and fallback-menu text. Uses the dated workshop string, including the year. */
export function workshopShareText(workshop: Workshop) {
  return `Free workshop for Baltimore teens ages ${WORKSHOP_AGES}: ${workshop.title}. ${workshop.date}, ${WORKSHOP_TIME}.`;
}

export const WORKSHOP_PAGE_PATHS = WORKSHOPS.map((workshop) => workshop.path);

/** All three dates fall before daylight saving time starts on March 14, 2027, so Eastern is UTC-5. */
const UTC_OFFSET = "-05:00";

/** Search-engine event data. Holds only what the Workshops page itself says. */
export const WORKSHOP_EVENTS = WORKSHOPS.map((w) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: w.title,
  description: w.text,
  startDate: `${w.day}T10:00:00${UTC_OFFSET}`,
  endDate: `${w.day}T12:30:00${UTC_OFFSET}`,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: WORKSHOP_HOST,
    address: {
      "@type": "PostalAddress",
      streetAddress: "5210 York Road",
      addressLocality: "Baltimore",
      addressRegion: "MD",
    },
  },
  image: `${SITE_URL}${w.image}`,
  url: `${SITE_URL}/workshops`,
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: 0,
    priceCurrency: "USD",
    url: `${SITE_URL}/workshops`,
  },
  typicalAgeRange: "14-18",
  maximumAttendeeCapacity: WORKSHOP_SEATS,
  organizer: { "@type": "Organization", name: ORG.legalName, url: SITE_URL },
}));

export const WORKSHOP_OPTIONS = WORKSHOPS.map((w) => `${w.short}: ${w.title}`);
