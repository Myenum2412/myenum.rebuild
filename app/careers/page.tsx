import type { Metadata } from "next";
import { HeroPair, Block, Steps, List } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { appWindow } from "@/lib/fragments";

export const metadata: Metadata = {
  title: "Careers | MyEnum Agency - Join Our Team of Developers & Designers",
  description: "Join MyEnum Agency - We are hiring talented software developers, web developers, UI/UX designers, digital marketers, and more. Work on exciting projects with a dynamic team. Apply now!",
  keywords: ["careers at MyEnum Agency","jobs at MyEnum","MyEnum hiring","software developer jobs","web developer jobs","UI UX designer jobs","digital marketing jobs","React developer jobs","Node.js developer jobs","full stack developer jobs","mobile app developer jobs","Flutter developer jobs","SEO specialist jobs","content writer jobs","graphic designer jobs","project manager jobs","business development jobs","IT jobs Chennai","IT jobs Bangalore","remote developer jobs","work from home jobs"],
};

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

const ROLES: [title: string, place: string, type: string, years: string, line: string][] = [
  ["Senior full stack developer", "Office or remote", "Full-time", "5+ years", "Lead enterprise web apps and mentor junior developers."],
  ["Frontend developer, React", "Chennai or remote", "Full-time", "2 to 4 years", "Build fast interfaces with our designers and backend team."],
  ["Backend developer, Node.js or Python", "Bangalore or remote", "Full-time", "2 to 5 years", "Design REST APIs and services, and keep databases quick."],
  ["Mobile app developer, Flutter or React Native", "Remote", "Full-time", "2 to 4 years", "Build cross-platform apps and publish them to both stores."],
  ["UI and UX designer", "Office or remote", "Full-time", "2 to 4 years", "Research, wireframes, prototypes and final screens in Figma."],
  ["Digital marketing specialist", "Office or remote", "Full-time", "2 to 4 years", "Run SEO, Google Ads and social campaigns for our clients."],
  ["SEO specialist", "Remote", "Full-time", "2 to 5 years", "Audits, keyword research, and on-page and off-page SEO."],
  ["Content writer, tech", "Remote", "Full-time or freelance", "1 to 3 years", "Blog posts, case studies, site copy and product docs."],
  ["Graphic designer", "Office or remote", "Full-time", "1 to 3 years", "Brand, social and campaign visuals for our clients."],
  ["DevOps engineer", "Remote", "Full-time", "3 to 6 years", "Cloud servers, CI/CD pipelines, uptime and security."],
  ["Project manager", "Chennai or remote", "Full-time", "4 to 7 years", "Run projects from kick-off to launch with clients and teams."],
  ["Business development executive", "Chennai or remote", "Full-time", "1 to 3 years", "Find new clients, write proposals and keep in touch."],
];

const apply = (t: string) => `mailto:hr@myenum.in?subject=${encodeURIComponent(`Application: ${t}`)}`;

/* hero · #roles all open roles · #benefits */
export default function CareersPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker={`${ROLES.length} open roles`}
        h1="Software and marketing jobs in India"
        lead="Roles in engineering, design and marketing. Work from our office, from Chennai or Bangalore, or remotely."
        primary={{ label: "Send your CV", href: "mailto:hr@myenum.in?subject=Career%20enquiry" }}
        secondary={{ label: "See the open roles", href: "#roles" }}
        slug="careers-hero" alt="MyEnum's list of open roles by team"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} html={appWindow({
          crumb: "MyEnum <i>/</i> <b>Open roles</b>", open: "Open", work: "Reading CVs", done: "Interviewing", search: "Search roles",
          cols: ["Team", "Role", "State", "Where"], side: [["Open", String(ROLES.length)], ["Engineering", "6"], ["Design", "2"], ["Marketing", "4"]],
          rows: [
            ["EN", 1, "Engineering", "Senior full stack developer", "Open", "Office"],
            ["EN", 1, "Engineering", "Frontend developer, React", "Open", "Chennai"],
            ["EN", 1, "Engineering", "Backend developer, Node.js", "Open", "Bangalore"],
            ["DS", 3, "Design", "UI and UX designer", "Open", "Remote"],
            ["MK", 4, "Marketing", "SEO specialist", "Open", "Remote"],
            ["MK", 4, "Marketing", "Digital marketing specialist", "Open", "Office"],
          ],
        })} /></div>}
      />

      <Block id="roles" label="Open roles" title="Roles we are hiring for"
        lead="Email your CV to hr@myenum.in with the role in the subject.">
        <List items={ROLES.map(([t, place, type, years, line]) => ({
          name: t, sub: `${place} · ${type} · ${years}`, text: line,
          end: <a className="bn-btn bn-btn--line" href={apply(t)}>Apply</a>,
        }))} />
      </Block>

      <Block id="benefits" dark label="Benefits" title="What you get with the job">
        <Steps items={[
          { title: "Salary and bonus", text: "Pay set against the market, with performance bonuses on top." },
          { title: "Hybrid work and learning", text: "Work from home or the office, with a yearly budget for courses and conferences." },
          { title: "Health cover and time off", text: "Cover for your family, plus holidays, sick leave and vacation." },
        ]} />
      </Block>
    </main>
  );
}
