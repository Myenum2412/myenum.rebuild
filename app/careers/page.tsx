import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { HeroPair, Block, Cards, Steps, List, Statement } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { hiringBoard } from "@/lib/dashboards";
import { ROLES } from "@/lib/roles";

export const metadata: Metadata = {
  ...pageMeta("/careers", "Careers at MyEnum | Engineering, Design & Marketing Roles",
    "Open roles at MyEnum in engineering, design and marketing, based in Chennai, Bangalore or remote. Build enterprise software and digital products."),
  keywords: ["careers at MyEnum", "MyEnum jobs", "software engineer jobs India", "React developer jobs", "Node.js developer jobs", "Flutter developer jobs", "UI UX designer jobs", "digital marketing jobs", "IT jobs Chennai", "remote developer jobs"],
};

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

/* the open roles grouped by team for the hero's board */
const TEAM_OF = (t: string) =>
  /designer/i.test(t) ? "Design" : /marketing|seo|content/i.test(t) ? "Marketing" : /manager|business/i.test(t) ? "Delivery" : "Engineering";
const TEAMS = ["Engineering", "Design", "Marketing", "Delivery"]
  .map((team) => [team, ROLES.filter((r) => TEAM_OF(r[0]) === team).map((r) => [r[0].split(",")[0], r[1]] as [string, string])] as [string, [string, string][]])
  .filter(([, rs]) => rs.length);

const apply = (t: string) => `mailto:hr@myenum.in?subject=${encodeURIComponent(`Application: ${t}`)}`;

/* hero · #why culture · #roles all open roles · #hiring process · #benefits */
export default function CareersPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker={`${ROLES.length} open positions`}
        h1="Build the systems organisations run on"
        lead="Join engineers, designers and growth specialists delivering enterprise software and digital products for clients in India, the UK and Germany. Office, hybrid and remote roles."
        primary={{ label: "View open positions", href: "#roles" }}
        secondary={{ label: "Send your CV", href: "mailto:hr@myenum.in?subject=Career%20enquiry" }}
        slug="careers-hero" alt="MyEnum's open positions grouped by team: engineering, design, marketing and delivery"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} html={hiringBoard(TEAMS)} /></div>}
      />

      <Block id="why" label="Life at MyEnum" title="Meaningful work, real ownership">
        <Cards cols={3} items={[
          { icon: "target", title: "Work that ships", text: "Your code and designs go live in production systems that clients depend on every day." },
          { icon: "users", title: "One team, every discipline", text: "Engineering, design and marketing work side by side, so you see the whole product." },
          { icon: "book", title: "Grow with us", text: "Mentoring from senior engineers and a yearly learning budget for courses and conferences." },
        ]} />
      </Block>

      <Block id="roles" label="Open positions" title="Current opportunities"
        lead="Email your CV to hr@myenum.in with the role in the subject line, or apply directly below.">
        <List items={ROLES.map(([t, place, type, years, line]) => ({
          name: t, sub: `${place} · ${type} · ${years}`, text: line,
          end: <a className="bn-btn bn-btn--line" href={apply(t)}>Apply</a>,
        }))} />
      </Block>

      <Block id="hiring" dark label="Hiring process" title="A clear, respectful hiring process">
        <Steps items={[
          { title: "Application review", text: "Our team reviews each CV against the requirements of the role." },
          { title: "Technical conversation", text: "A practical discussion of your experience and a task relevant to the role." },
          { title: "Meet the team and offer", text: "Meet the people you would work with, followed by a written offer." },
        ]} />
      </Block>

      <Block id="benefits" label="Benefits" title="Rewards that support you">
        <Cards cols={3} items={[
          { icon: "chart", title: "Competitive compensation", text: "Market-benchmarked salaries with performance bonuses." },
          { icon: "globe", title: "Hybrid flexibility", text: "Work from the office or from home, with a yearly learning budget." },
          { icon: "health", title: "Health and time off", text: "Health cover for your family, plus holidays, sick leave and vacation." },
        ]} />
      </Block>

      <Statement id="culture" label="Our culture">
        We hire people who care about <em>the craft and the client</em> in equal measure.
      </Statement>
    </main>
  );
}
