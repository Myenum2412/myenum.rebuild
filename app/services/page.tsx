import type { Metadata } from "next";
import { getMergedKeywords } from "@/src/seo/defaultKeywords";
import { Raw, v } from "@/components/site/Raw";
import { HeroPair, Pair, Block, Steps, List, Faq } from "@/components/site/Pair";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";
import { terminalRun } from "@/lib/fragments";

export const metadata: Metadata = {
  title: "Services | MyEnum Agency - Software Development, Web & Digital Marketing Services",
  description: "Explore MyEnum Agency's comprehensive services: custom software development, web development, mobile apps, SaaS products, and digital marketing solutions for businesses worldwide.",
  keywords: getMergedKeywords("/services"),
};

const SERVICES: [string, string][] = [
  ["Websites", "Next.js and React sites, with SEO from day one."],
  ["Mobile apps", "Flutter and React Native apps for Android and iOS."],
  ["Online stores", "Shopify, WooCommerce or custom, with Razorpay, Stripe or PayPal."],
  ["SaaS and custom software", "Multi-tenant platforms with subscription billing."],
  ["ERP and CRM", "Inventory, HR and finance, shaped to your process."],
  ["Digital marketing", "SEO, Google Ads and social media management, reported weekly."],
];

const lanes = JSON.stringify({
  layout: "lanes",
  alt: "Your brief goes to one MyEnum team, which runs design, development and marketing side by side.",
  input: { label: "Your brief", icon: "ui:file-text", sub: "First call" },
  core: { label: "MyEnum team" },
  lanes: [
    { label: "Screens designed", icon: "figma", done: true, sub: "Figma" },
    { label: "App built", icon: "nextjs", done: true, sub: "Next.js, Flutter" },
    { label: "Launch campaign", icon: "google-ads", done: true, sub: "SEO, Google Ads" },
  ],
});

const STACK: [string, string][] = [
  ["nextjs", "Next.js"], ["react", "React"], ["typescript", "TypeScript"], ["nodejs", "Node.js"],
  ["python", "Python"], ["postgres", "PostgreSQL"], ["mongodb", "MongoDB"], ["graphql", "GraphQL"],
  ["aws", "AWS"], ["docker", "Docker"], ["figma", "Figma"], ["flutter", "Flutter"],
];

const FAQ: [string, string][] = [
  ["Will my website work on phones?", "Yes. Every site we build adapts to phones, tablets and desktops, and we test it on each."],
  ["How fast will my website load?", "Most of our sites load in under 2 seconds. We compress images, trim code and host on fast servers."],
  ["Can you build a store that takes payments?", "Yes. We connect Stripe, PayPal or Razorpay, and you manage products and orders from an admin panel."],
  ["Is the design made for us?", "Yes. Every design starts from your brand and your customers, never from a template."],
  ["Do you handle hosting and maintenance?", "Yes. Hosting, backups, security updates and fixes, so the site keeps running after launch."],
  ["How secure will it be?", "We set up SSL, secure payment processing and regular security updates from the first release."],
];

/* hero · #list services beside the delivery lanes · #process three steps · #stack tools · #questions FAQ */

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

export default function ServicesPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="Services"
        h1="Software development in India"
        lead="We plan, design, build and launch, then host and support what we built. A website takes 2 to 4 weeks; custom software 2 to 6 months."
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "How we work", href: "#process" }}
        slug="services-hero" alt="A release's tests passing in a terminal"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(480)} data-ui-loop html={terminalRun()} /></div>}
      />

      <Pair n={1} id="list" label="What we build" title="Six things we build" alt="Your brief goes to one MyEnum team, which runs design, development and marketing side by side"
        media={<div className="dg" data-diagram={lanes} />}>
        <List items={SERVICES.map(([name, text]) => ({ name, text }))} />
      </Pair>

      <Block id="process" dark label="How we work" title="How a project runs, in 3 steps"
        lead="The people who build your app also run its launch, so nothing is lost between two agencies.">
        <Steps items={[
          { title: "Plan the scope with you", text: "We study your goals and buyers, then write a roadmap with dates and a fixed quote." },
          { title: "Build and test each release", text: "Clean, tested code, shown to you after every sprint so you can click through it." },
          { title: "Launch and keep it running", text: "We deploy, then host, back up and update it, and fix what comes up." },
        ]} />
      </Block>

      <Block id="stack" label="Tools" title="The tools we build with"
        lead="Twelve tools cover almost every project, from the first Figma screen to the server it runs on.">
        <ul className="bn-tools bn-tools--6">
          {STACK.map(([id, n]) => (
            <li key={id}><img data-icon={id} src={`/assets/icons/${id}.svg`} alt="" width={32} height={32} /><span>{n}</span></li>
          ))}
        </ul>
      </Block>

      <Block id="questions" dark title="Questions" lead="What clients ask before a website or app project.">
        <Faq items={FAQ} />
      </Block>
    </main>
  );
}
