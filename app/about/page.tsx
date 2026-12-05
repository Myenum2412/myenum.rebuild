import type { Metadata } from "next";
import { HeroPair, Pair, Block, Steps } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { ClientTiles } from "@/components/site/ClientLogos";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";
import { projectsWindow, toggles } from "@/lib/fragments";

export const metadata: Metadata = {
  title: "About Us | MyEnum Agency - Trusted Software & Digital Marketing Company India",
  description: "Learn about MyEnum Agency - your trusted partner for software development, web development, mobile apps, SaaS products, and digital marketing solutions. Complete business solutions under one roof.",
  keywords: ['about MyEnum Agency', 'software development company India', 'web development company Tamil Nadu', 'digital agency India', 'MyEnum team'],
  openGraph: {
    title: 'About Us | MyEnum Agency',
    description: 'Learn about MyEnum Agency - your trusted partner for software development, web development, mobile apps, and digital marketing solutions.',
    url: 'https://myenum.in/about',
    siteName: 'MyEnum Agency',
    type: 'website',
    images: [{ url: '/iconc.webp', width: 1200, height: 630, alt: 'About MyEnum Agency - Software & Digital Solutions' }]
  },
  twitter: { card: 'summary_large_image', title: 'About Us | MyEnum Agency', description: 'Learn about MyEnum Agency - your trusted partner for software development, web development, mobile apps, and digital marketing solutions.' },
  alternates: { canonical: 'https://myenum.in/about' },
  robots: { index: true, follow: true },
};

/* hero + facts · #work three cards · #team engineers in your team · #clients logos */

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

export default function AboutPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="Building software since 2020"
        h1="A software agency from India"
        lead="Engineers, designers and marketers in one office, building software, apps and websites for clients in India, the UK and Germany."
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "See open roles", href: "/careers" }}
        slug="about-hero" alt="MyEnum's project board: websites, apps and campaigns in progress"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} data-ui-loop html={projectsWindow()} /></div>}
        facts={[
          ["2020", "The year MyEnum started, in Tamil Nadu"],
          ["India, UK, Germany", "Where our clients are"],
          ["Tamil, English, Hindi", "The languages we answer the phone in"],
        ]}
      />

      <Block id="work" label="How we work" title="How we work with you">
        <Steps items={[
          { title: "Short sprints", text: "Each sprint ends with a release you can click through and comment on." },
          { title: "Tests on every release", text: "Automated tests catch bugs before your users do." },
          { title: "One team", text: "Design, code and marketing sit in the same room, so nothing is lost in a hand-over." },
        ]} />
      </Block>

      <Pair n={2} id="team" title="Engineers inside your team"
        lead="When you need more hands, our engineers join your stand-ups and work in your repository and task board."
        alt="A team setup with daily stand-ups, your repository and your task board switched on"
        link={{ label: MAIN_ACTION, href: MAIN_HREF }}
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(380)} html={toggles("Team setup", [["Daily stand-up with you", "On your call, 15 minutes", true], ["Your repository", "GitHub or GitLab", true], ["Your task board", "Jira, Trello or ours", true], ["Weekend cover", "On request", false]])} /></div>} />

      <Block id="clients" label="Clients" title="Teams we work with"
        lead="Clinics, shops, factories and schools, mostly in Tamil Nadu and Kerala.">
        <ClientTiles />
      </Block>
    </main>
  );
}
