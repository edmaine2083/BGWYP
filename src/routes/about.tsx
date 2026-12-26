import { createFileRoute, Link } from "@tanstack/react-router";
import { Scale, TrendingUp, ShieldCheck, Home, Sprout, Landmark } from "lucide-react";
import { ORG, ORG_IDS, POLICY_DOCS } from "@/config";
import { FinancialTransparency } from "@/components/funders/FinancialTransparency";
import { Milestones } from "@/components/funders/Results";
import { docHref } from "@/lib/public-docs";
import { seo } from "@/lib/seo";
import { Card, H2, PageHero, Photo, Section, T } from "@/components/site/ui";
import { PHOTOS } from "@/content/photos";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "/about",
      "About Our Baltimore Youth Financial Literacy Nonprofit",
      "The mission, story, leadership, and finances of BGWYP, a Baltimore youth financial literacy nonprofit for ages 11 to 24.",
    ),
  component: About,
});

const VALUES = [
  { i: Scale, t: "Integrity" },
  { i: TrendingUp, t: "Economic empowerment" },
  { i: ShieldCheck, t: "Youth safety" },
  { i: Home, t: "Community reinvestment" },
  { i: Sprout, t: "Generational vision" },
];
const PEOPLE: { name: string; role: string; bio: string | string[]; photo?: string; focus?: string; frame?: { transform: string; transformOrigin: string } }[] = [
  {
    name: "Edward J. Shepard, MBA",
    role: "Founder & Executive Director",
    photo: "/edward-shepard.jpg",
    focus: "object-[center_8%]",
    bio: [
      "Edward J. Shepard learned business the hard way: going door to door. Early in his career he sold across multiple states, often moving to a new market every week, where rejection was routine and the weather was rarely kind. Those years taught him what he still believes: results come from showing up, staying consistent and building trust one conversation at a time.",
      "That lesson has carried him through more than two decades of work across corporate enterprise, municipal government and the entertainment industry. For more than a decade he advised national brands and franchise organizations on operations, sales strategy and profitability. As Director of Human Resources and Organizational Strategy for a Maryland town, he worked alongside leadership and staff to raise staffing levels from 73% to 95%, bring contracts in under budget and open new paths to promotion. He is also an author, producer and speaker, and he wrote Entrepreneurial Edge: Mastering Tips and Tricks for Success, a practical guide for new business owners.",
      "Today, as owner of EJS Consulting Agency, L.L.C., Edward has worked with more than 100 organizations, helping leaders put clear systems in place so their businesses can grow without depending on one person. He serves on the Board of Directors of the Community Law Center and holds an MBA from the University of Maryland Global Campus and a B.A. from Johnson C. Smith University.",
      "Edward founded Building Generational Wealth Youth Program because he believes it is irresponsible to ask young people to do better without helping them be better. No one handed him a roadmap, and he does not think Baltimore’s young people should have to find theirs alone. Through BGWYP, he is committed to giving them the financial knowledge, career strategy and mentorship to build lasting economic legacies. He remains, in his words, a student of the work.",
    ],
  },
  {
    name: "Ja-Mel Johnson",
    role: "Chair of the Board and Chair, Governance Committee",
    photo: "/ja-mel-johnson.jpg",
    bio: [
      "Ja-Mel Johnson is an operations and human resources leader who has built his career on strong systems and strong teams. He is Chief Operating Officer of Create Baltimore (formerly the Baltimore Office of Promotion & The Arts), the city’s arts council and events agency, where he has also served as Human Resources Director since 2021. In that work he helps one of Baltimore’s best-known cultural institutions run smoothly behind the scenes, from staffing and workforce strategy to day-to-day operations.",
      "Before coming to Baltimore, Ja-Mel spent nearly a decade with human services organizations in New York. He rose from senior recruiter to recruiting supervisor, senior talent acquisition specialist and human resources manager, and built deep expertise in hiring, retention and creating workplaces where people can do their best work. He also holds a certification in Diversity, Equity, and Inclusion.",
      "As Chair of the Board, he leads the Board of Directors and its governance work. As Chair of BGWYP’s Governance Committee, Ja-Mel makes sure the organization’s policies, Board practices and operations meet the standards that families, partners and funders expect. He brings both structure and care to the Board’s work, so BGWYP grows on a foundation built to last.",
    ],
  },
  {
    name: "Tamara Robinson",
    role: "Treasurer and Chair of the Finance Committee",
    photo: "/tamara-robinson.jpg",
    bio: [
      "Tamara Robinson is Chief Financial Officer of Create Baltimore (formerly the Baltimore Office of Promotion & The Arts), the city’s arts council and events agency. She is a nonprofit finance leader with hands-on experience in financial oversight, governance, compliance and administration.",
      "At BGWYP, Tamara holds two roles. As Treasurer, she co-signs the organization’s financial transactions with the Executive Director. As Chair of the Finance Committee, she oversees the budget, cash, financial controls, insurance and monthly reporting, so the Board has accurate numbers before every decision.",
      "Her priority is putting strong systems in place before BGWYP welcomes its first cohort: sound financial controls, clear policies and careful stewardship of every dollar. She believes the habits BGWYP teaches young people, such as budgeting with intention, planning ahead and making informed financial decisions, should also guide how the organization itself is run.",
    ],
  },
  {
    name: "Dr. Stacy Shepard",
    role: "Education Chair and Secretary",
    photo: "/stacy-shepard.jpg",
    bio: [
      "Dr. Stacy Shepard is an award-winning educational leader, Executive Director-Superintendent, speaker, bestselling author, pastor and founder of AriseNOW, LLC. With nearly two decades of experience in education, she is passionate about developing leaders, empowering others, and creating learning environments where every child and adult can thrive. As Executive Director-Superintendent, she leads her school’s strategic vision, academic direction and operations.",
      "Dr. Shepard’s leadership has produced real results for students. As a school principal in North Carolina, she led her school to student growth in the top 10% of the state, reduced suspensions by 70% through restorative practices, cut student attrition from 36% to 17%, and lowered chronic absenteeism from 43% to 30%. Earlier in her career she was a dean of students, a district academic coach and a middle-grades language arts teacher, and she was named Teacher of the Year. Her honors include the 2026 Best Principal Award.",
      "Beyond the classroom, she founded AriseNOW, a women’s empowerment and life-coaching organization, and SheLeads Educational Consulting. She also hosts the podcast A Note From the Principal’s Desk. Dr. Shepard holds a Ph.D. in Educational Leadership and Administration from Capella University, an M.A. in Administration from Central Michigan University, and a B.A. in English from North Carolina Central University.",
      "As Education Chair and Secretary, she guides the curriculum and makes sure every stage of the program meets young people where they are. Outside of work, Stacy enjoys writing, traveling, trying new experiences, and spending quality time with family and friends. She believes that faith, service and lifelong learning are the foundation of a meaningful life.",
    ],
  },
  {
    name: "Dr. Frederick V. Engram Jr.",
    role: "Director and Education Committee",
    photo: "/frederick-engram.jpg",
    focus: "object-[center_18%]",
    frame: { transform: "scale(1.28)", transformOrigin: "center 34%" },
    bio: [
      "Dr. Frederick V. Engram Jr. is an Assistant Professor of Higher Education at Fairleigh Dickinson University, a critical scholar, an author, and an advocate for legal education. His research and teaching examine how race and racism shape higher education systems and the law. His work focuses on how structural racism operates within institutions, and on how African Americans navigate and make sense of anti-Black racism in academic settings and in society at large.",
      "Dr. Engram is the author of Black Liberation Through Action and Resistance: MOVE (Rowman & Littlefield). His commentary has appeared in Forbes, Blavity, and Diverse Issues in Higher Education (now EDU Ledger). A sought-after speaker on equity and the future of higher education, he delivered the opening keynote at the 57th annual conference of the Northeastern Educational Research Association.",
      "He earned his Doctor of Education from Northeastern University’s College of Professional Studies, where he received the Innovative Academic Excellence Award. He also holds a B.A. from Johnson C. Smith University and a master’s degree from the University of Phoenix. He is currently seeking his sports law degree in compliance at Seton Hall University School of Law. He was inducted into the Martin Luther King Jr. International Chapel Collegium of Scholars at Morehouse College by Founding Dean Rev. Dr. Lawrence Edward Carter Sr.",
      "On BGWYP’s Education Committee, Dr. Engram helps ensure that the program prepares Baltimore’s young people to navigate the institutions that shape their futures, from the classroom to college to their careers.",
    ],
  },
  {
    name: "Gerald Green",
    role: "Chair, Procurement & Grants Committee",
    photo: "/gerald-green.jpg",
    focus: "object-[center_22%]",
    bio: [
      "Gerald Green is a contracts and procurement leader with a career built on making sure organizations get full value from every dollar they spend. He is Deputy Director of Contracts and Procurement at Events DC, the official convention and sports authority for the District of Columbia, where he has worked since 2022. He joined Events DC as a Senior Contracts and Procurement Analyst, was promoted to Manager of Contracts and Procurement, and then stepped into his current leadership role.",
      "Earlier in his career, Gerald worked at Doctors Community Hospital and Prince George's Community College. There he built deep expertise in purchasing, supply chain and materials management, budgets and contract negotiation, the everyday disciplines that keep hospitals, colleges and public agencies running. He holds a Bachelor of Business Administration from Strayer University and a certificate in Government Contracting from Prince George's Community College.",
      "As Chair of BGWYP's Procurement & Grants Committee, Gerald guides the organization's grant strategy and oversees how it buys goods and services. He makes sure every dollar is spent responsibly and transparently, so funders, partners and families can trust that their investment goes straight to Baltimore's young people.",
    ],
  },
  {
    name: "Daniel M. Wilkins",
    role: "Chair, Risk & Safeguarding Committee",
    photo: "/daniel-wilkins.jpg",
    bio: [
      "Daniel M. Wilkins brings more than 15 years of experience in federal service, security planning and large-scale operations. Since 2013 he has served with the Federal Aviation Administration as an Implementation Lead for the deployment and logistics of the Standard Terminal Automation Replacement System (STARS), the technology air traffic controllers use to keep the nation’s airspace safe.",
      "Daniel has led security for some of the country’s most visible events. As Deputy Director of Access Control for the 2013 Presidential Inaugural Committee, he built the credentialing and clearance process for more than 3,000 officials and VIPs and directed a team of 13 coordinators. As Security Manager for the 2012 Democratic National Convention, he oversaw safety and security planning at Bank of America Stadium and Charlotte Douglas International Airport and recruited and supervised 1,500 volunteers. On Capitol Hill, he served as Special Assistant and Legislative Correspondent for Congressman G.K. Butterfield and as Subcommittee Clerk for the House Committee on Homeland Security.",
      "Daniel holds a B.A. in Political Science from the University of North Carolina at Chapel Hill. As Chair of BGWYP’s Risk & Safeguarding Committee, he leads the Board’s oversight of youth safety and risk management. He brings a planner’s discipline and a protector’s instinct to making sure every young person in the program is safe, supported and set up to succeed.",
    ],
  },
];
const initials = (n: string) => n.replace(/^Dr\.\s/, "").split(/\s+/).filter((w) => /^[A-Z]/.test(w) && !w.endsWith(".") && w !== "MBA").map((w) => w.charAt(0)).slice(0, 2).join("");

function About() {
  return (
    <>
      <PageHero title="About" intro="Who we are and what we believe." />
      <Section labelledBy="mission">
        <div className="max-w-3xl">
          <H2 id="mission">Our mission</H2>
          <p className="mt-4">To equip Baltimore youth and young adults ages 11 through 24 with financial knowledge, career strategy, mentorship, professional exposure, negotiation skills, and asset-building discipline to increase economic mobility in historically underserved communities.</p>
        </div>
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div>
            <H2>Our story</H2>
            <div className="mt-6 space-y-4">
              <p>Baltimore’s young people have never lacked talent, drive or people in their corner. Parents and grandparents, teachers, coaches, pastors, block captains and community organizations have been investing in this city’s youth for generations, often with too few resources and too little recognition. Building Generational Wealth Youth Program joins that work. We are not the answer; we are one more asset for a generation that has been disinvested for far too long.</p>
              <p>The need is real. In Baltimore, about 1 in 4 children grow up in poverty, more than twice the rate across Maryland.<sup>1</sup> One in six young adults is out of school, out of work, and without education beyond high school.<sup>2</sup> And nationwide, Gen Z answers only 38% of basic personal finance questions correctly, lower than any other generation.<sup>3</sup></p>
              <p>Ownership is uneven too. In 2022, the typical Black family nationwide held about $16 in wealth for every $100 held by the typical white family.<sup>4</sup> Here in Baltimore, the city is committing $3 billion over 15 years to bring vacant rowhouses back into use.<sup>5</sup> Our young people should be ready to own a share of that future.</p>
              <p>We tell young people to save, to stay out of debt, and to plan for the future. But Maryland does not require a standalone personal finance course to graduate high school, and a 2026 effort to change that stalled in committee. When we expect young people to manage money they were never taught to manage, the gap isn’t theirs. It’s ours to help close.</p>
              <p>Edward J. Shepard, MBA, founded BGWYP in 2026 on that belief. Over 20 years in government, entertainment and corporate business, he learned that success is built on three things: knowledge, discipline, and the right people around you. BGWYP exists to add to what Baltimore’s families and communities already give their young people, not to replace it.</p>
              <p>BGWYP teaches young people ages 11 to 24 how money, work and ownership really function. They build real budgets, resumes and plans for their future, guided by mentors who stay with them every step of the way. We work alongside schools, families and community partners, because no single program can do this alone.</p>
              <p>We don’t just expect more from our young people. We invest in them, together with everyone who already does.</p>
              <p className="pt-2 font-display text-gold-deep">
                <span className="block sm:inline">Educate. Empower. Elevate.</span>{" "}
                <span className="block sm:inline">Build Legacies.</span>
              </p>
            </div>
            <p className="mt-6 text-[10px] leading-snug text-muted-foreground">
              Sources: <sup>1</sup>{" "}
              <a href="https://fred.stlouisfed.org/data/PPU18MD24510A156NCEN" className="underline" target="_blank" rel="noopener noreferrer">U.S. Census Bureau, Small Area Income and Poverty Estimates (2024), and Annie E. Casey Foundation, KIDS COUNT Data Book (2026).</a>{" "}
              <sup>2</sup>{" "}
              <a href="https://aecf.org/blog/a-profile-of-youth-and-young-adults-in-baltimore" className="underline" target="_blank" rel="noopener noreferrer">Annie E. Casey Foundation, A Profile of Youth and Young Adults in Baltimore (2024).</a>{" "}
              <sup>3</sup>{" "}
              <a href="https://gflec.org/initiatives/personal-finance-index/" className="underline" target="_blank" rel="noopener noreferrer">TIAA Institute and Global Financial Literacy Excellence Center, Personal Finance Index (2026).</a>{" "}
              <sup>4</sup>{" "}
              <a href="https://www.federalreserve.gov/econres/notes/feds-notes/greater-wealth-greater-uncertainty-changes-in-racial-inequality-in-the-survey-of-consumer-finances-20231018.html" className="underline" target="_blank" rel="noopener noreferrer">Aladangady, Chang and Krimmel, Federal Reserve FEDS Notes (2023).</a>{" "}
              <sup>5</sup>{" "}
              <a href="https://baltimorecity.gov/vacants" className="underline" target="_blank" rel="noopener noreferrer">City of Baltimore, vacant properties plan.</a>
            </p>
          </div>
          <Photo src={PHOTOS.conversation.src} alt={PHOTOS.conversation.alt} width={PHOTOS.conversation.width} height={PHOTOS.conversation.height} className="rounded-xl" />
        </div>
      </Section>
      <Section tone="paper" labelledBy="values">
        <H2 id="values">Our values</H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map(({ i: I, t }) => (
            <li key={t}><Card className="h-full text-center"><span className="icon-ring"><I aria-hidden /></span><p className="mt-3 font-display font-semibold">{t}</p></Card></li>
          ))}
        </ul>
      </Section>
      <Section labelledBy="leaders">
        <H2 id="leaders">Our leadership</H2>
        <ul className="mt-8 grid gap-6 lg:grid-cols-2">
          {PEOPLE.map(({ name, role, bio, photo, focus, frame }) => (
            <li key={name}>
              <Card className="h-full">
                <div className="flex items-center gap-4">
                  {photo ? (
                    <span className="grid h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-gold">
                      <img src={photo} alt="" width={80} height={80} style={frame} className={`h-full w-full object-cover ${focus ?? "object-[center_18%]"}`} />
                    </span>
                  ) : (
                    <span aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-gold bg-ink font-display text-xl text-gold">{initials(name)}</span>
                  )}
                  <div>
                    <p className="font-display text-lg font-semibold">{name}</p>
                    <p className="text-muted-foreground">{role}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-4">
                  {(Array.isArray(bio) ? bio : [bio]).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="dark" labelledBy="run">
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <span className="icon-ring text-gold"><Landmark aria-hidden /></span>
          <div>
            <H2 id="run" onDark>How we are run</H2>
            <p className="mt-4 max-w-3xl text-ink-muted">An independent Board with committees for finance, education, grants, governance, and risk and safeguarding. Written policies on conflicts of interest and related parties. Executive Director pay set by disinterested directors.</p>
            <p className="mt-4 text-ink-muted">{ORG_IDS}</p>
            <h3 className="mt-6 text-lg text-gold">Governance documents</h3>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-ink-muted">
              {POLICY_DOCS.map(({ label, file }) => {
                const href = docHref(file);
                return (
                  <li key={file}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold underline"
                      >
                        {label} (PDF)
                      </a>
                    ) : (
                      label
                    )}
                  </li>
                );
              })}
            </ul>
            <Link to="/partner" hash="funders" className="btn btn-outline-gold mt-6">
              For Funders
            </Link>
          </div>
        </div>
      </Section>
      <FinancialTransparency />
      <Section labelledBy="where">
        <H2 id="where">Where we are</H2>
        <Milestones />
        <ol className="mx-auto mt-8 max-w-2xl border-l-2 border-gold">
          {[
            ["Incorporated as a Maryland nonprofit", "Done", ORG.incorporated],
            ["Board of Directors seated", "Done", "[DATE BOARD SEATED]"],
            ["Website and bgwyp.org email live", "Done", "[DATE WEBSITE LIVE]"],
            ["Community surveys open", "Done", "[DATE SURVEYS OPENED]"],
            ["Federal 501(c)(3) application", "Pending", `Filed ${ORG.form1023Filed}`],
            [
              "Maryland charitable solicitation registration",
              "In progress",
              "[EXPECTED REGISTRATION DATE]",
            ],
            ["Partners and program sites", "In progress", "[EXPECTED SITE DATE]"],
            ["First cohort of 60 launches", "Coming", ORG.cohortLaunch],
          ].map(([label, state, note]) => (
            <li key={label} className="relative py-4 pl-8">
              <span aria-hidden className="absolute top-6 -left-[7px] h-3 w-3 rounded-full border-2 border-gold bg-background" />
              <p className="font-semibold">{label}</p>
              <p className="text-sm font-semibold text-gold-deep">
                {state}
                {note ? (
                  <span className="font-normal text-foreground">
                    . <T>{note}</T>
                  </span>
                ) : null}
              </p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
