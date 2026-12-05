import type { Metadata } from "next";
import { getMergedKeywords } from "@/src/seo/defaultKeywords";
import { Raw, v } from "@/components/site/Raw";
import { HeroPair, Pair, Block, Cards, Steps, Statement, Faq } from "@/components/site/Pair";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";
import { terminalRun } from "@/lib/fragments";

export const metadata: Metadata = {
  title: "Capabilities | MyEnum - Enterprise Software, Digital Products & Growth Engineering",
  description: "MyEnum's capabilities: enterprise software, web platforms, mobile products, digital commerce, cloud engineering and performance marketing, delivered by one accountable team.",
  keywords: getMergedKeywords("/services"),
};

const lanes = JSON.stringify({
  layout: "lanes",
  alt: "Your initiative goes to one MyEnum team, which runs design, engineering and growth in parallel.",
  input: { label: "Your initiative", icon: "ui:file-text", sub: "Discovery" },
  core: { label: "MyEnum team" },
  lanes: [
    { label: "Experience design", icon: "figma", done: true, sub: "Figma" },
    { label: "Engineering", icon: "nextjs", done: true, sub: "Next.js, Flutter" },
    { label: "Growth", icon: "google-ads", done: true, sub: "SEO, Google Ads" },
  ],
});

const STACK: [string, string][] = [
  ["nextjs", "Next.js"], ["react", "React"], ["typescript", "TypeScript"], ["nodejs", "Node.js"],
  ["python", "Python"], ["postgres", "PostgreSQL"], ["mongodb", "MongoDB"], ["graphql", "GraphQL"],
  ["aws", "AWS"], ["docker", "Docker"], ["figma", "Figma"], ["flutter", "Flutter"],
];

const FAQ: [string, string][] = [
  ["Which engagement model is right for us?", "Fixed scope suits a well-defined project; time-and-materials suits a product that will evolve; a dedicated team suits long-running roadmaps. We advise on the best fit after discovery."],
  ["How do you ensure quality?", "Code review on every change, automated tests in the delivery pipeline and a working release for you to review at the end of each sprint."],
  ["Can you integrate with our existing systems?", "Yes. We connect new platforms to ERPs, payment gateways, CRMs and messaging through their APIs, and migrate data from legacy systems."],
  ["How do you approach security?", "Encrypted connections, role-based access, secure payment processing and regular security updates from the first release onwards."],
  ["Will our platform perform on every device?", "Every interface we ship is responsive and tested on phones, tablets and desktops, with performance budgets for fast loading."],
  ["What happens after launch?", "Every delivery includes a 30-day support warranty. Ongoing hosting, monitoring and enhancements are available under a support agreement."],
];

/* hero · #capabilities six cards · #model one team, three lanes · #engagement models · #process · #stack · #faq */

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

export default function ServicesPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="Capabilities"
        h1="Engineering capability for every stage of growth"
        lead="From the first architecture decision to the system that runs your operations every day, MyEnum brings strategy, design, engineering and growth under one accountable team."
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "Our delivery process", href: "#process" }}
        trust={["Websites live in 2 to 4 weeks", "Platforms in 2 to 6 months"]}
        slug="services-hero" alt="A release's automated tests passing in a terminal"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(480)} data-ui-loop html={terminalRun()} /></div>}
      />

      <Block id="capabilities" label="What we deliver" title="Six capabilities, one standard of engineering">
        <Cards cols={3} items={[
          { icon: "layers", title: "Enterprise software", text: "ERP, CRM, inventory, HR and finance systems built around your processes rather than forcing new ones.", points: ["Workflow automation", "Reporting and dashboards"] },
          { icon: "code", title: "Web platforms", text: "High-performance corporate sites, portals and web applications on Next.js and React, search-ready from day one.", points: ["Content management", "Core Web Vitals"] },
          { icon: "phone", title: "Mobile products", text: "Native-quality Android and iOS apps in Flutter and React Native, published and maintained in both stores.", points: ["Offline-ready", "Push and payments"] },
          { icon: "cart", title: "Digital commerce", text: "Shopify, WooCommerce and custom storefronts with Razorpay, Stripe and PayPal, plus order and inventory sync.", points: ["Checkout optimisation", "Marketplace integration"] },
          { icon: "cloud", title: "SaaS and cloud", text: "Multi-tenant platforms with subscription billing, deployed on AWS with containers and automated pipelines.", points: ["Scalable architecture", "CI/CD and monitoring"] },
          { icon: "chart", title: "Growth and marketing", text: "SEO, Google Ads and social programmes measured against revenue, with transparent weekly reporting.", points: ["Search performance", "Campaign analytics"] },
        ]} />
      </Block>

      <Pair n={2} id="model" label="One accountable team" title="Design, engineering and growth, in parallel"
        lead="Your initiative is run by a single team, so decisions made in design carry through to code and into launch. No hand-offs between agencies, no lost context."
        alt="Your initiative goes to one MyEnum team, which runs design, engineering and growth in parallel"
        media={<div className="dg" data-diagram={lanes} />} />

      <Block id="engagement" label="Engagement models" title="Flexible models, one commitment to outcomes">
        <Cards cols={3} items={[
          { icon: "target", title: "Fixed scope", text: "A defined deliverable, timeline and price, agreed in writing before work begins. Ideal for well-specified projects." },
          { icon: "clock", title: "Time and materials", text: "Flexible capacity for products that evolve with your market, billed transparently against delivered work." },
          { icon: "users", title: "Dedicated team", text: "Engineers who join your stand-ups, repositories and boards, extending your team for long-term roadmaps." },
        ]} />
      </Block>

      <Block id="process" dark label="Delivery process" title="How every engagement runs"
        lead="A disciplined process gives you visibility at every step and a production-ready result at the end.">
        <Steps items={[
          { title: "Discovery and architecture", text: "Stakeholder workshops, user research and a technical architecture, closed with a scoped roadmap and estimate." },
          { title: "Iterative delivery", text: "Two-week sprints with code review, automated testing and a working release for you to review." },
          { title: "Launch and run", text: "Managed go-live, monitoring, security updates and a roadmap for continuous improvement." },
        ]} />
      </Block>

      <Block id="stack" label="Technology" title="A modern, proven technology stack"
        lead="We choose mature, well-supported technologies, so your platform is easy to hire for and maintain for years.">
        <ul className="bn-tools bn-tools--6">
          {STACK.map(([id, n]) => (
            <li key={id}><img data-icon={id} src={`/assets/icons/${id}.svg`} alt="" width={32} height={32} /><span>{n}</span></li>
          ))}
        </ul>
      </Block>

      <Statement id="principle" label="Engineering principle">
        Software should be <em>simple to operate</em>, easy to extend and built to outlast the project that created it.
      </Statement>

      <Block id="faq" title="Frequently asked questions" lead="Answers on engagement, quality and support.">
        <Faq items={FAQ} />
      </Block>
    </main>
  );
}
