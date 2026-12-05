import type { Metadata } from "next";
import { HeroPair, Pair, Block, Cards, Stats, Statement } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { ClientTiles } from "@/components/site/ClientLogos";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";
import { toggles } from "@/lib/fragments";
import { engagementTimeline } from "@/lib/dashboards";
import { ROLES } from "@/lib/roles";

export const metadata: Metadata = {
  title: "About MyEnum | Software Engineering Company Since 2020",
  description: "MyEnum is a software engineering company founded in 2020 in Tamil Nadu, India, delivering enterprise software, digital products and Freshworks consulting for clients in India, the UK and Germany.",
  keywords: ['about MyEnum Agency', 'software development company India', 'web development company Tamil Nadu', 'digital agency India', 'MyEnum team'],
  openGraph: {
    title: 'About MyEnum',
    description: 'A software engineering company founded in 2020, serving clients in India, the UK and Germany.',
    url: 'https://myenum.in/about',
    siteName: 'MyEnum Agency',
    type: 'website',
    images: [{ url: '/iconc.webp', width: 1200, height: 630, alt: 'About MyEnum Agency - Software & Digital Solutions' }]
  },
  twitter: { card: 'summary_large_image', title: 'About MyEnum', description: 'A software engineering company founded in 2020, serving clients in India, the UK and Germany.' },
  alternates: { canonical: 'https://myenum.in/about' },
  robots: { index: true, follow: true },
};

/* hero + facts · #mission statement · #figures · #values · #team · #clients */

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

export default function AboutPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="About MyEnum"
        h1="Engineering partners to ambitious organisations"
        lead="Founded in Tamil Nadu in 2020, MyEnum brings engineers, designers and growth specialists together in one team, delivering software for clients in India, the United Kingdom and Germany."
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "Join our team", href: "/careers" }}
        slug="about-hero" alt="A twelve-week engagement plan from discovery through design, engineering, testing, launch and support"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} html={engagementTimeline()} /></div>}
        facts={[
          ["Founded 2020", "Headquartered in Tamil Nadu, India"],
          ["Three markets", "India, the United Kingdom and Germany"],
          ["Multilingual", "Consulting in English, Tamil and Hindi"],
        ]}
      />

      <Statement id="mission" label="Our mission">
        To give every organisation we serve <em>technology it can rely on</em>: built with care, explained with clarity and supported for the long term.
      </Statement>

      <Block id="values" label="What we stand for" title="The principles behind every engagement">
        <Cards cols={4} items={[
          { icon: "shield", title: "Accountability", text: "One team owns the outcome from discovery to support. No hand-offs, no gaps." },
          { icon: "check", title: "Engineering quality", text: "Code review, automated testing and documentation on every release." },
          { icon: "spark", title: "Transparency", text: "Written scope and estimates, and a working release to review every sprint." },
          { icon: "globe", title: "Long-term partnership", text: "We support, evolve and scale what we build as your organisation grows." },
        ]} />
      </Block>

      <Pair n={2} id="team" label="Team extension" title="Senior engineers, embedded in your team"
        lead="When your roadmap needs more capacity, our engineers join your stand-ups and work in your repositories and task boards, aligned to your standards."
        alt="A team setup with daily stand-ups, your repository and your task board switched on"
        link={{ label: MAIN_ACTION, href: MAIN_HREF }}
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(380)} html={toggles("Team setup", [["Daily stand-up with you", "On your call, 15 minutes", true], ["Your repository", "GitHub or GitLab", true], ["Your task board", "Jira, Trello or ours", true], ["Weekend cover", "On request", false]])} /></div>} />

      <section className="bn-card" id="figures" aria-label="MyEnum in figures">
        <Stats items={[
          [<>2020</>, "The year MyEnum was founded"],
          [<>3</>, "Markets served across two continents"],
          [<>3</>, "Working languages: English, Tamil and Hindi"],
          [<>{ROLES.length}</>, "Open roles across engineering, design and marketing"],
        ]} />
      </section>

      <Block id="clients" dark label="Clients" title="The organisations we work with"
        lead="Healthcare providers, manufacturers, retailers, schools and service firms across India and beyond.">
        <ClientTiles />
      </Block>
    </main>
  );
}
