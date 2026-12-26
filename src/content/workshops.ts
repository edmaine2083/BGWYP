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
    title: "What Careers Really Pay",
    date: "Saturday, February 20, 2027",
    short: "Feb. 20",
    text: "Compare college, the trades, and going straight to work by what each one costs and pays.",
    image: "/workshops/careers.jpg",
    alt: "Workshop flyer with a map of three paths: college, trades, and work.",
  },
  {
    title: "Budgeting and Setting Goals",
    date: "Saturday, March 6, 2027",
    short: "March 6",
    text: "Build a simple budget, put savings first, and set a money goal.",
    image: "/workshops/budgeting.jpg",
    alt: "Workshop flyer with a sample handwritten budget.",
  },
  {
    title: "Your First Paycheck",
    date: "Saturday, March 13, 2027",
    short: "March 13",
    text: "Read a pay stub line by line and see why take-home pay is less than gross pay.",
    image: "/workshops/first-paycheck.jpg",
    alt: "Workshop flyer with a sample pay stub.",
  },
] as const;

export const WORKSHOP_OPTIONS = WORKSHOPS.map((w) => `${w.short}: ${w.title}`);
