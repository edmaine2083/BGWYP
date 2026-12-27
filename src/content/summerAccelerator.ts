export type StageId = "foundations" | "exploration" | "mastery" | "transition";

export const summerStages: { id: StageId; name: string; audience: string }[] = [
  { id: "foundations", name: "Foundations", audience: "Grades 6–8" },
  { id: "exploration", name: "Exploration", audience: "Grades 9–10" },
  { id: "mastery", name: "Mastery", audience: "Grades 11–12" },
  { id: "transition", name: "Transition-Age", audience: "Ages 18–24" },
];

export type StageWeek = {
  learn: string[];
  activity?: { name: string; description: string };
  leaveWith: string;
};

export type Week = {
  number: number;
  title: string;
  theme: string;
  byStage: Record<StageId, StageWeek>;
};

export const summerAccelerator = {
  heading: "Summer Accelerator",
  tagline: "Phase 1 · Eight weeks. Four stages. One plan for life.",
  intro:
    "The Summer Accelerator starts every young person's journey. For eight weeks, each participant works through the lessons for their own stage, at the right depth for their grade or age. Then all four stages come together to present at the Showcase. Choose a stage to see what young people learn and build each week.",
  stats: [
    { value: "8", label: "Weeks" },
    { value: "32", label: "Days" },
    { value: "192", label: "Hours" },
  ],
  schedule: "8 weeks · 4 days a week · 6 hours a day",
  dates: "The Summer Accelerator begins June 2027. We share exact dates with registered families",
  location: "Baltimore. We share site details with registered families",
  selectorLabel: "Choose a stage",
  weeks: [
    {
      number: 1,
      title: "The Baltimore Legacy",
      theme:
        "Wealth starts with knowing what is around you and who owns it. Everyone begins by mapping their community and their starting point.",
      byStage: {
        foundations: {
          learn: [
            "Money is a tool for exchanging value, not a measure of a person's worth",
            "Needs vs. wants, and the money beliefs we pick up from home and community",
            "Opportunity cost: a dollar spent on one thing can't be spent on another",
            "What their own neighborhood offers: libraries, transit, businesses, and rec centers",
          ],
          activity: {
            name: "Corner Store Economy",
            description:
              "Groups run a pretend corner store. Stock is limited and customers have different budgets, so they see opportunity cost play out live.",
          },
          leaveWith:
            "A neighborhood opportunity map and a first money-skills check. They also interview a trusted adult about the money lesson that adult wishes they had learned sooner.",
        },
        exploration: {
          learn: [
            "How Baltimore's economy works and which fields are growing",
            "Where their own interests connect to real careers in the city",
            "A first look at what they already know about careers and money",
          ],
          leaveWith: "A map of the local economy, tied to the careers they like.",
        },
        mastery: {
          learn: [
            "Where they come from and how it shapes the road ahead",
            "How ready they are for college, training, or work after high school",
            "Setting the starting point for their capstone plan",
          ],
          leaveWith:
            "A map of where they come from with their thoughts on it, and a first check of how ready they are for the next step after high school.",
        },
        transition: {
          learn: [
            "Taking stock of their current living, work, and school situation",
            "Naming what is in the way, such as transportation, child care, or housing",
            "Building a plan to remove those barriers so they can focus on growth",
          ],
          leaveWith:
            "A plan to clear what is in their way, and a clear starting point for the summer.",
        },
      },
    },
    {
      number: 2,
      title: "Wealth Fundamentals",
      theme: "The core money skills: how to earn, budget, save, and know where every dollar goes.",
      byStage: {
        foundations: {
          learn: [
            "Building a Spend / Save / Give budget from sample income",
            "How a bank or credit union account works, and spotting hidden fees and subscriptions",
            "Simple vs. compound growth, and why starting early matters",
            "Setting a clear savings goal with a deadline",
          ],
          activity: {
            name: "Month-in-a-Minute and Two Friends, Two Futures",
            description:
              "Participants redo their budget as surprise costs hit. Then they chart two friends who save the same amount, one starting at 12 and one at 22, to see compound growth at work.",
          },
          leaveWith:
            "A starter budget, a savings goal contract signed with a trusted adult, and a passed wealth-math quiz (80% mastery).",
        },
        exploration: {
          learn: [
            "Reading a paystub: gross vs. net pay, taxes, and common deductions",
            "Comparing checking and savings accounts, banks and credit unions, and their fees",
            "Spotting and avoiding common scams aimed at teens",
          ],
          activity: {
            name: "Paystub Analysis Lab",
            description:
              "Participants read sample paystubs and find the deductions. Then they work out take-home pay and plan a month's budget.",
          },
          leaveWith:
            "A finished paystub lab and a side-by-side look at two real accounts they could choose.",
        },
        mastery: {
          learn: [
            "Everything in the paystub lab, plus what a job is worth in full: pay, benefits, and retirement",
            "Comparing an hourly job with a salaried job that has benefits",
            "What different paths after high school cost and pay back",
          ],
          activity: {
            name: "Total Compensation Lab",
            description:
              "Participants compare an hourly offer with a salaried offer that has benefits. They see what a job is really worth.",
          },
          leaveWith:
            "A side-by-side look at the full worth of two jobs, and a first look at what their options after high school pay back.",
        },
        transition: {
          learn: [
            "Building a budget to live on their own: rent, bills, food, transportation, and savings",
            "Tax basics: W-2s, 1099s, and when to get free filing help",
            "Judging a job offer by more than its salary",
          ],
          activity: {
            name: "Tax Preparation Module",
            description:
              "Participants walk through a basic tax return with sample forms. They learn where to find free tax help.",
          },
          leaveWith: "A budget for living on their own and a clear plan for filing taxes.",
        },
      },
    },
    {
      number: 3,
      title: "Banking, Credit & Real Accounts",
      theme:
        "Young people learn how banks, credit unions, interest, and credit work, and how to use real accounts with care.",
      byStage: {
        foundations: {
          learn: [
            "Banks vs. credit unions",
            "How interest pays you",
            "Keeping a savings goal tracker",
          ],
          activity: {
            name: "Savings Goal Tracker",
            description:
              "A first youth savings account is opened or planned with a parent or guardian.",
          },
          leaveWith:
            "A savings goal tracker and a youth savings account opened or planned with a parent or guardian.",
        },
        exploration: {
          learn: [
            "Checking, debit and digital payments",
            "How credit and credit scores work",
            "Spotting predatory lending (unfair loans)",
          ],
          leaveWith:
            "A clearer view of checking, debit, digital payments, credit scores, and predatory lending.",
        },
        mastery: {
          learn: [
            "Credit reports and scores",
            "Building credit early",
            "Student loans vs. grants",
            "The true cost of borrowing",
          ],
          leaveWith:
            "A plan to read credit reports and scores, build credit early, and weigh student loans against grants.",
        },
        transition: {
          learn: ["Reading your own credit report", "A credit-building plan", "A debt payoff plan"],
          leaveWith:
            "A credit-building plan and a debt payoff plan based on their own credit report.",
        },
      },
    },
    {
      number: 4,
      title: "Creative Entrepreneurship",
      theme:
        "Turning skills and ideas into money, from a first business idea to a real application.",
      byStage: {
        foundations: {
          learn: [
            "Naming three of their skills that other people would value or pay for",
            "The difference between a product and a service",
            "Pricing, cost, and profit, and how to tell a good deal from a scam",
            "Why earning safely and with permission matters at their age",
          ],
          activity: {
            name: "Shark-Free Pitch Day",
            description:
              "Pairs write a one-minute pitch and set a price. Then they work out cost vs. profit on 10 sales to classmates who act as customers.",
          },
          leaveWith: "A skills page in their portfolio and their first business idea.",
        },
        exploration: {
          learn: [
            "Different ways to earn: wages, gig work, freelancing, and ownership",
            "Pricing, costs, and break-even for a simple business",
            "Turning what they do at school, at home, and in the community into strong resume lines",
          ],
          activity: {
            name: "Pitch Day with Mentors",
            description:
              "Teams build a business idea and test prices with peers. Then they pitch to local entrepreneurs and mentors for feedback.",
          },
          leaveWith: "A first resume draft and a plan for the career sectors they want to explore.",
        },
        mastery: {
          learn: [
            "Building a one-page business idea with prices that make sense",
            "Putting together a strong scholarship or job application",
            "Presenting their work to mentors and responding to feedback",
          ],
          activity: {
            name: "Pitch Day with Mentors",
            description:
              "Teams pitch to local entrepreneurs and mentors, who give feedback on one strength and one gap.",
          },
          leaveWith: "A one-page business idea or a complete scholarship or job packet.",
        },
        transition: {
          learn: [
            "How a sole proprietorship, an LLC, and a nonprofit differ, in basic terms",
            "Why business and personal money must stay separate",
            "First steps to register a venture, track income, and manage taxes",
          ],
          activity: {
            name: "Start a Business or a Nonprofit?",
            description:
              "Teams pick the right setup for real cases and map the first 90 days. A guest attorney or CPA joins for Q&A.",
          },
          leaveWith:
            "Business files with market research, prices, and start-up costs, or a job placement packet.",
        },
      },
    },
    {
      number: 5,
      title: "Social Capital & Power",
      theme:
        "Who you know matters. Participants build the relationships and networks that open doors.",
      byStage: {
        foundations: {
          learn: [
            "Who the trusted adults in their life are and how each one can help",
            "How to ask for help and introduce themselves with confidence",
          ],
          leaveWith: "A trusted-adult support map.",
        },
        exploration: {
          learn: [
            "How to reach out to mentors and professionals with confidence",
            "Building a support ladder of people who can help them move up",
            "Finding and using good resources in the fields they like",
          ],
          activity: {
            name: "Mentor Outreach Practice",
            description:
              "Participants practice what to say when they reach out. Then they make real connections with professionals and mentors.",
          },
          leaveWith:
            "Scripts for reaching out to mentors, a support ladder, and five career resources.",
        },
        mastery: {
          learn: [
            "How colleges, employers, and other groups make choices, and who the gatekeepers are",
            "How to reach out directly to admissions counselors and hiring managers",
            "Turning gatekeepers into allies",
          ],
          activity: {
            name: "Gatekeeper Role-Play",
            description:
              "Participants act out a talk with an admissions counselor or hiring manager. They practice making their case.",
          },
          leaveWith:
            "A map of the schools, employers, and groups they need to reach, and a plan to contact them directly.",
        },
        transition: {
          learn: [
            "Using their network to find jobs, promotions, and other chances",
            "Leading and teaching younger participants in a professional way",
          ],
          activity: {
            name: "Near-Peer Practicum",
            description:
              "Participants help lead activities for the younger Foundations group. BGWYP staff are always present.",
          },
          leaveWith: "A network they know how to use, and hands-on practice as a leader.",
        },
      },
    },
    {
      number: 6,
      title: "Homes, Work & Ownership",
      theme:
        "Young people look at who owns the block, how work starts, and what it takes to rent, buy, and keep a home.",
      byStage: {
        foundations: {
          learn: ["Who owns the block?", "Renting vs. owning", "A family housing budget"],
          activity: {
            name: "Who Owns the Block?",
            description: "A neighborhood walk, then a family housing budget game.",
          },
          leaveWith: "Notes from the neighborhood walk and a family housing budget.",
        },
        exploration: {
          learn: [
            "First-job paperwork: I-9, W-4, and direct deposit",
            "Workplace expectations",
            "A job shadow or worksite visit",
          ],
          activity: {
            name: "Job Shadow or Worksite Visit",
            description: "Participants go on a job shadow or worksite visit.",
          },
          leaveWith:
            "Finished practice forms for a first job, and notes from a job shadow or worksite visit.",
        },
        mastery: {
          learn: ["Rent vs. buy math", "How a mortgage works", "A job shadow or worksite visit"],
          activity: {
            name: "Job Shadow or Worksite Visit",
            description: "Participants go on a job shadow or worksite visit.",
          },
          leaveWith:
            "Rent vs. buy math, a first look at how a mortgage works, and notes from a job shadow or worksite visit.",
        },
        transition: {
          learn: [
            "Homebuyer readiness",
            "Down payment help",
            "Keeping a home in the family: clear title, wills, and property taxes",
          ],
          leaveWith:
            "A check of how ready they are to buy a home. It covers down payment help, clear title, wills, and property taxes.",
        },
      },
    },
    {
      number: 7,
      title: "The Generational Plan",
      theme: "Everything comes together into a real plan for the future, and for the family.",
      byStage: {
        foundations: {
          learn: [
            "Assets put money in your pocket and liabilities take it out",
            "What ownership means for a family across generations",
            "How to lead a short, respectful money conversation at home",
          ],
          activity: {
            name: "Asset or Liability?",
            description:
              "A card-sort game with debate rounds. The answer often depends on how a thing is used, like a phone for a side business vs. for games.",
          },
          leaveWith:
            "A family checklist and a guided money talk at home. They bring one takeaway to share at the Showcase.",
        },
        exploration: {
          learn: [
            "Comparing college, trade school, apprenticeships, the military, and work by what each one costs and pays back",
            "How Baltimore's history, including housing and lending policy, shaped who could build wealth",
            "Building a pathway plan they can act on",
          ],
          activity: {
            name: "Pathway ROI Lab",
            description:
              "Teams compare three routes by 10-year cost, likely earnings, and debt, using real public data.",
          },
          leaveWith: "A pathway memo comparing two or three options.",
        },
        mastery: {
          learn: [
            "Everything in the Pathway ROI Lab, plus FAFSA, scholarships, and student loans",
            "Planning for income, savings, and career growth over time",
          ],
          activity: {
            name: "Pathway ROI Lab",
            description:
              "Teams compare routes by cost and return, then turn the best option into a long-term plan.",
          },
          leaveWith: "A 5- or 10-year financial and career plan.",
        },
        transition: {
          learn: [
            "Protecting what they build: insurance, wills, and naming beneficiaries",
            "Renting vs. buying, and the real costs of owning a home",
            "Local programs and trusted housing counselors for first-time buyers",
          ],
          activity: {
            name: "The Family Property Puzzle and House Hunt",
            description:
              "Teams see what happens when a family member dies without a will. Then they walk through buying a home, from pre-approval to closing.",
          },
          leaveWith: "A 12-month plan to stay steady, build a legacy, and get ready to own a home.",
        },
      },
    },
    {
      number: 8,
      title: "Showcase and Next Steps",
      theme:
        "Participants present their work to families, mentors, and partners, and lock in their next steps.",
      byStage: {
        foundations: {
          learn: ["Showing their work with confidence to family and community"],
          activity: {
            name: "Portfolio Showcase",
            description:
              "Participants show their portfolio, budget, and business idea at the community Showcase.",
          },
          leaveWith: "A completed portfolio and a confirmed fall schedule.",
        },
        exploration: {
          learn: ["Presenting a career path and backing up their choices"],
          activity: {
            name: "Pathway Presentation",
            description: "Participants present the path they chose and the plan behind it.",
          },
          leaveWith:
            "A career path plan they have presented, and fall check-ins set with their mentor.",
        },
        mastery: {
          learn: ["Defending a capstone plan in front of mentors and professionals"],
          activity: {
            name: "Capstone Defense",
            description:
              "Participants defend their capstone plan. It is scored with a portfolio rubric.",
          },
          leaveWith: "A verified next step after high school.",
        },
        transition: {
          learn: ["Settling on a placement and sticking with the plan"],
          activity: {
            name: "Placement and Certification",
            description:
              "Participants finish their placement packets. They can also earn Level-Up Mentor Certification to mentor younger participants.",
          },
          leaveWith:
            "A placement packet, 30-day follow-ups on the calendar, and Level-Up Mentor Certification.",
        },
      },
    },
  ] as Week[],
  included: {
    heading: "What's included",
    items: ["Meals", "Transportation", "Materials", "Mentors"],
    text: "Meals, transportation support, all materials, and mentors at every step.",
  },
  showcase: {
    heading: "Join us at the Showcase",
    text: "All four stages present together to families, mentors, and partners.",
  },
};
