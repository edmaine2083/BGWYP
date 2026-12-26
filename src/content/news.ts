import { ORG } from "@/config";
import { WORKSHOP_DATES, WORKSHOP_LOCATION, WORKSHOP_SEATS } from "@/content/workshops";

export type NewsEntry = {
  /** Shown as written, for example "Nov 17, 2026". */
  date: string;
  /** Machine-readable date: YYYY-MM or YYYY-MM-DD. */
  dateTime?: string;
  headline: string;
  summary: string;
  link?: { href: string; label: string };
  /** Draft entries stay off the page. Remove this line to publish. */
  draft?: boolean;
};

/** Newest first. Figures are as of each entry's date, so they do not follow later config changes. */
export const NEWS: NewsEntry[] = [
  {
    // Add the vote date, move this entry into date order, and remove `draft` once the Board votes.
    date: "[DATE]",
    headline: "Board approves the 2027 workshop series.",
    summary: "",
    draft: true,
  },
  {
    date: "Dec 2026",
    dateTime: "2026-12",
    headline: "Free Saturday workshop series scheduled.",
    summary: `Three free Money & Careers workshops for Baltimore teens ages 14–18 on ${WORKSHOP_DATES}, at ${WORKSHOP_LOCATION}. Each workshop has ${WORKSHOP_SEATS} seats.`,
    link: { href: "/workshops", label: "See the workshops" },
  },
  {
    date: "Dec 2026",
    dateTime: "2026-12",
    headline: "Community in-kind support passes $40,000 in pledges.",
    summary:
      "Baltimore professionals and organizations have pledged an estimated $40,417 in volunteer time, space and services toward BGWYP's $100,000 2027 in-kind goal. Most pledged support is scheduled for 2027 workshops and programs.",
    link: { href: "/partner#in-kind", label: "See in-kind support" },
  },
  {
    date: "Nov 17, 2026",
    dateTime: "2026-11-17",
    headline: "BGWYP receives its SAM.gov Unique Entity ID.",
    summary: `The first step toward federal grant eligibility. The ID is ${ORG.uei}, and full SAM entity registration is in progress.`,
  },
  {
    date: "July 9, 2026",
    dateTime: "2026-07-09",
    headline: "BGWYP incorporates as a Maryland nonprofit.",
    summary: `${ORG.legalName} became a Maryland nonprofit corporation. Its 501(c)(3) application is pending.`,
  },
];

export const publishedNews = (entries: NewsEntry[] = NEWS) =>
  entries.filter((entry) => !entry.draft);
