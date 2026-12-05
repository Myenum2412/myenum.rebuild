import type { Metadata } from "next";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";
import { Raw, v } from "@/components/site/Raw";
import { HeroPair, Pair, Block, Steps, Faq } from "@/components/site/Pair";
import { ClientTiles } from "@/components/site/ClientLogos";
import { clinicWindow, projectsWindow, freshworksHub } from "@/lib/fragments";

export const metadata: Metadata = {
  title: "MyEnum Agency | Software Development Company in India",
  description: "MyEnum builds custom software, websites, mobile apps and online stores, sets up Freshworks, and runs the marketing that sells them. Building in Tamil Nadu since 2020.",
  keywords: ["MyEnum Agency", "software development company India", "website development", "mobile app development", "custom software", "Freshworks partner", "The Doctor Pro", "clinic management software"],
};

/* hero + facts · #build three linked cards · #product The Doctor Pro · #freshworks hub · #clients logos · #faq */

const HOME_FAQ: [string, string][] = [
  ["How long does a software project take?", "A simple website takes 2 to 4 weeks. Custom software or a mobile app usually takes 2 to 6 months."],
  ["How do you price development work?", "By project, by the hour or as a dedicated team. The first consultation and the quote are free."],
  ["Do you host and support what you build?", "Yes. Hosting, backups, security updates and fixes, so it keeps running after launch."],
  ["Which languages does the team speak?", "English, Tamil and Hindi."],
];

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

export default function Home() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="Building software since 2020"
        h1={<>Software and apps, <span className="bn-acc">built in India.</span></>}
        lead="Custom software, websites and mobile apps, and the marketing that sells them. One team plans, builds, launches and supports it."
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "See our services", href: "/services" }}
        slug="home-hero"
        alt="MyEnum's project board: websites, apps and campaigns in progress"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} data-ui-loop html={projectsWindow()} /></div>}
        facts={[
          ["Since 2020", "Software, apps and websites for clients in India, the UK and Germany"],
          ["3 languages", "We work in English, Tamil and Hindi"],
          ["Free quote", "The first call and the estimate cost nothing"],
        ]}
      />

      <Block id="build" label="What we do" title="What we build"
        lead="Three kinds of work, each run by the same team from the first call to support after launch.">
        <Steps items={[
          { title: "Custom software and websites", text: "ERP, CRM and booking systems, and websites with an admin panel you edit yourself.", href: "/services", go: "See the services" },
          { title: "Apps, stores and search", text: "Flutter apps for Android and iOS, Shopify or WooCommerce stores with UPI, and SEO and Google Ads.", href: "/services#list", go: "See what we build" },
          { title: "Freshworks setup", text: "Freshdesk, Freshsales and Freshservice set up by a registered partner, with your old data moved across.", href: "/partnership", go: "See the Freshworks work" },
        ]} />
      </Block>

      <Pair n={2} id="product" label="Our own product" title="The Doctor Pro, clinic software"
        lead="Appointments, patients, prescriptions and reports in one window, built and supported by our team."
        link={{ label: "See The Doctor Pro", href: "/product" }}
        slug="home-doctor-pro" alt="The Doctor Pro's list of today's appointments"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} html={clinicWindow()} /></div>} />

      <Pair n={1} id="freshworks" label="Registered partner" title="Freshworks, set up and supported"
        lead="We set up Freshdesk, Freshsales and Freshservice, move your old tickets and contacts across, and connect your email, WhatsApp and store."
        link={{ label: "See the Freshworks work", href: "/partnership" }}
        alt="Freshworks connected to Gmail, WhatsApp, Instagram, Facebook, Shopify and a website chat"
        media={<div className="dg" data-diagram={freshworksHub} />} />

      <Block id="clients" dark label="Clients" title="Teams we have built for"
        lead="Clinics, factories, event studios, schools and shops across Tamil Nadu and beyond.">
        <ClientTiles />
      </Block>

      <Block id="faq" title="Questions" lead="Quick answers before your first call."
        aside={<a className="bn-btn bn-btn--ink" href="/contact">Ask us something else</a>}>
        <Faq items={HOME_FAQ} />
      </Block>
    </main>
  );
}
