import type { Metadata } from "next";
import { HeroPair, Pair, Block, Cards, Steps, Statement, Faq } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";
import { freshworksHub, migrationFiles, toggles } from "@/lib/fragments";
import { serviceDashboard } from "@/lib/dashboards";

export const metadata: Metadata = {
  title: "Freshworks Partner | MyEnum - Implementation, Migration & Custom Apps",
  description: "MyEnum is a registered Freshworks partner. We implement Freshdesk, Freshsales, Freshservice and the wider suite, migrate data without downtime and build custom integrations.",
  keywords: ["Freshworks partner", "Freshworks implementation partner", "Freshdesk implementation", "Freshsales CRM setup", "Freshservice ITSM", "Freshworks migration", "Freshworks custom apps", "MyEnum"],
};

/* hero · #suite six products · #ecosystem hub · #how three steps · #setup · #apps · #statement · #faq */

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

export default function PartnershipPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="Registered Freshworks partner"
        h1="Customer operations, unified on Freshworks"
        lead="MyEnum implements the Freshworks suite end to end: solution design, configuration, zero-downtime migration, custom integrations and the enablement that makes your teams adopt it."
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "Explore the suite", href: "#suite" }}
        trust={["Implementation and migration", "Custom Marketplace apps", "Training and managed support"]}
        slug="partnership-hero" alt="Freshdesk service performance: first response time, resolution within SLA, satisfaction and tickets by channel"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(580)} html={serviceDashboard()} /></div>}
      />

      <Block id="suite" label="The suite" title="Six Freshworks products, implemented to your process">
        <Cards cols={3} items={[
          { logo: "freshworks", title: "Freshdesk", text: "Omnichannel customer support with tickets from email, chat and social in one prioritised queue." },
          { logo: "freshworks", title: "Freshsales", text: "A sales CRM with pipeline visibility, lead scoring and automated follow-ups." },
          { logo: "freshworks", title: "Freshservice", text: "IT service management for your own staff, with asset tracking and SLAs." },
          { logo: "freshworks", title: "Freshchat", text: "Conversational support on WhatsApp and your website, with bots for routine requests." },
          { logo: "freshworks", title: "Freshmarketer", text: "Segments, campaigns and customer journeys driven by your CRM data." },
          { logo: "freshworks", title: "Freshcaller", text: "A cloud contact centre integrated directly into your helpdesk." },
        ]} />
      </Block>

      <Pair n={2} id="ecosystem" label="Integration" title="Every channel, one customer record"
        lead="We connect Freshworks to email, WhatsApp, social channels, your store and your ERP, so every team works from the same customer history."
        alt="Freshworks connected to Gmail, WhatsApp, Instagram, Facebook, Shopify and website chat"
        media={<div className="dg" data-diagram={freshworksHub} />} />

      <Block id="how" label="Methodology" title="From discovery workshop to measurable adoption">
        <Steps items={[
          { title: "Design and migrate", text: "Routing, automations and SLAs designed with your teams. Tickets, contacts and deals migrate with zero downtime." },
          { title: "Integrate and extend", text: "Marketplace apps and middleware connect Freshworks to your ERP, commerce and messaging platforms." },
          { title: "Enable and optimise", text: "Administrator and agent training, then ongoing tuning and Freddy AI automation for routine requests." },
        ]} />
      </Block>

      <Pair n={1} id="setup" label="Migration" title="Your history, migrated without disruption"
        lead="Tickets, contacts, deals and attachments move across in planned phases, verified at each step, while your teams keep working."
        alt="Migration files moving tickets, contacts and deals into Freshworks"
        media={<div className="stage stage--fade-br"><Raw className="at-corner wide" style={v({ "--w": "560px", "--ax": "28px", "--ay": "40px" })} html={migrationFiles()} /></div>} />

      <Pair n={2} id="apps" label="Custom apps" title="Custom applications where the platform ends"
        lead="Order sync, return-driven tickets and invoices in the agent sidebar: purpose-built apps that fit Freshworks to your operation."
        alt="A custom Freshworks app's settings: ERP order sync, tickets from returns, invoices in the ticket sidebar"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(400)} html={toggles("Custom app", [["Sync orders from your ERP", "Every 15 minutes", true], ["Create a ticket from a return", "In your store", true], ["Show the customer's invoices", "In the ticket sidebar", true], ["Send a WhatsApp update", "When a ticket closes", false]])} /></div>} />

      <Statement id="statement" label="Partner commitment">
        A Freshworks rollout succeeds when <em>your teams use it every day</em>. We stay until they do.
      </Statement>

      <Block id="faq" title="Frequently asked questions" lead="What teams ask before a Freshworks implementation.">
        <Faq items={[
          ["Can you migrate from another helpdesk or CRM?", "Yes. We migrate tickets, contacts, deals and attachments from common platforms and spreadsheets, in verified phases with no downtime."],
          ["Do you build custom Freshworks apps?", "Yes. We build Marketplace apps and middleware that connect Freshworks to your ERP, commerce and messaging systems."],
          ["Do you provide training and ongoing support?", "Yes. We train administrators and agents, and offer ongoing administration, tuning and automation under a support agreement."],
        ]} />
      </Block>
    </main>
  );
}
