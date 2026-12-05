import type { Metadata } from "next";
import { HeroPair, Pair, Block, Steps, List } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";
import { freshdeskWindow, freshworksHub, migrationFiles, toggles } from "@/lib/fragments";

export const metadata: Metadata = {
  title: "Partnership Program | MyEnum Agency - Become a Partner for Software & Digital Solutions",
  description: "Partner with MyEnum Agency for complete business solutions, software development, and digital marketing. Join our partnership program for mutual growth. Freshworks Partner. India, UAE, USA, Global partners welcome.",
  keywords: ["MyEnum partnership","Freshworks partner","software partnership","digital solutions partner","business partnership","technology partner India","Freshworks implementation partner","software development partnership","digital marketing partnership"],
};

/* hero · #suite · #how three steps · #setup · #apps */

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

const SUITE: [string, string][] = [
  ["Freshdesk", "Tickets from email, chat and social in one queue."],
  ["Freshsales", "A sales pipeline with automated follow-ups."],
  ["Freshservice", "IT service desk for your own staff."],
  ["Freshchat", "Chatbots and live chat on WhatsApp and your site."],
  ["Freshmarketer", "Segments, campaigns and customer journeys."],
  ["Freshcaller", "A cloud phone system inside your helpdesk."],
];

export default function PartnershipPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="Registered Freshworks partner"
        h1="Freshworks setup and support in India"
        lead="We set up Freshdesk, Freshsales and Freshservice, move your data across without downtime, build custom apps and train your team."
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "See the suite", href: "#suite" }}
        slug="partnership-hero" alt="A Freshdesk ticket queue"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(600)} data-ui-loop html={freshdeskWindow()} /></div>}
      />

      <Pair n={1} id="suite" label="The suite" title="Six Freshworks products, set up for you"
        alt="Freshworks connected to Gmail, WhatsApp, Instagram, Facebook, Shopify and a website chat"
        media={<div className="dg" data-diagram={freshworksHub} />}>
        <List items={SUITE.map(([name, text]) => ({ name, text }))} />
      </Pair>

      <Block id="how" dark label="How we work" title="From workshop to go-live">
        <Steps items={[
          { title: "Set up and migrate", text: "Routing rules and automations shaped to your teams. Tickets, contacts and deals move across with zero downtime." },
          { title: "Custom apps", text: "Marketplace apps and middleware that connect Freshworks to your ERP, store and messaging." },
          { title: "Support after go-live", text: "Admin, tuning and training, so your team keeps using it. Freddy AI answers the routine questions." },
        ]} />
      </Block>

      <Pair n={1} id="setup" title="Your old data, moved without downtime"
        lead="From the first workshop to routing rules and automations. Your ERP connects by API."
        alt="Migration files moving tickets, contacts and deals into Freshworks"
        media={<div className="stage stage--fade-br"><Raw className="at-corner wide" style={v({ "--w": "560px", "--ax": "28px", "--ay": "40px" })} html={migrationFiles()} /></div>} />

      <Pair n={2} id="apps" title="Custom apps for what the box does not do"
        lead="Order sync, tickets from returns and invoices in the ticket sidebar, built to your process."
        alt="A custom Freshworks app's settings: ERP order sync, tickets from returns, invoices in the ticket sidebar"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(400)} html={toggles("Custom app", [["Sync orders from your ERP", "Every 15 minutes", true], ["Create a ticket from a return", "In your store", true], ["Show the customer's invoices", "In the ticket sidebar", true], ["Send a WhatsApp update", "When a ticket closes", false]])} /></div>} />
    </main>
  );
}
