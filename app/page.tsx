import type { Metadata } from "next";
import { pageMeta, faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";
import { Raw, v } from "@/components/site/Raw";
import { HeroPair, Pair, Block, Cards, Stats, Statement, Steps, Faq } from "@/components/site/Pair";
import { ClientTiles } from "@/components/site/ClientLogos";
import { freshworksHub } from "@/lib/fragments";
import { deliveryDashboard, clinicDashboard } from "@/lib/dashboards";

export const metadata: Metadata = {
  ...pageMeta("/", "MyEnum | Software Engineering Company and Maker of MyClinic",
    "MyEnum builds enterprise software, mobile products and MyClinic clinic management software, and is a Freshworks partner."),
  keywords: ["MyEnum", "software engineering company", "custom software development", "enterprise software", "mobile app development", "Freshworks partner", "MyClinic", "digital transformation"],
};

/* hero + trust · #figures · #capabilities · #product · #freshworks · #approach statement · #delivery · #clients · #faq */

const HOME_FAQ: [string, string][] = [
  ["What kind of organisations do you work with?", "Growing businesses and established organisations in healthcare, manufacturing, retail, education and professional services."],
  ["How are engagements structured?", "Fixed-scope projects with a written estimate, time-and-materials for evolving products, or a dedicated team that works inside your process. We recommend a model after the first consultation."],
  ["How long does a typical project take?", "A corporate website takes 2 to 4 weeks. A custom platform or mobile product usually reaches its first release in 2 to 6 months, delivered in short, reviewable sprints."],
  ["Do you support systems after launch?", "Yes. Every delivery includes a 30-day support warranty, and we offer ongoing hosting, monitoring, security updates and maintenance under a support agreement."],
  ["Who owns the code and the data?", "You do. Once the project is paid in full, ownership of the delivered work, including source code and designs, transfers to you."],
];

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd([{ name: "Home", href: "/" }]) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(HOME_FAQ) }} />
      <main id="top" className="bn-main">
        <HeroPair
          kicker="Software engineering partner"
          h1={<>Technology that moves your business <span className="bn-acc">forward.</span></>}
          lead="MyEnum designs, engineers and runs custom software, mobile products and customer platforms for organisations that need them to work, at scale and for years."
          primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
          secondary={{ label: "Explore capabilities", href: "/services" }}
          trust={["Registered Freshworks partner", "Global delivery", "30-day support warranty"]}
          slug="home-hero"
          alt="A programme overview: workstreams, the current sprint, workstream progress and weekly deployments"
          media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} html={deliveryDashboard()} /></div>}
        />

        <section className="bn-card" id="figures" aria-label="MyEnum in figures">
          <Stats items={[
            [<>2020</>, "Engineering software for clients since our founding year"],
            [<>3<em>+</em></>, "Markets served globally"],
            [<>6</>, "Freshworks products we implement and support"],
            [<>30<em>-day</em></>, "Support warranty included with every delivery"],
          ]} />
        </section>

        <Block id="capabilities" label="Capabilities" title="End-to-end engineering, from strategy to support"
          lead="One accountable team takes your initiative from discovery to a production system, then keeps it secure and performing."
          aside={<a className="bn-btn bn-btn--line" href="/services">All capabilities</a>}>
          <Cards cols={3} items={[
            { icon: "layers", title: "Enterprise software", text: "ERP, CRM and workflow platforms shaped around how your organisation actually operates.", points: ["Process automation", "System integration", "Role-based access"], href: "/services", go: "Explore software" },
            { icon: "phone", title: "Digital products", text: "Web and mobile products for Android and iOS, designed for adoption and engineered for scale.", points: ["Product design", "Flutter and React", "Cloud back ends"], href: "/services#capabilities", go: "Explore products" },
            { icon: "headset", title: "Customer experience", text: "Freshworks implementation that unifies support, sales and service across every channel.", points: ["Freshdesk and Freshsales", "Data migration", "Custom apps"], href: "/partnership", go: "Explore Freshworks" },
          ]} />
        </Block>

        <Pair n={2} id="product" label="Our product" title="MyClinic: clinic operations, unified"
          lead="Our own clinic management software runs appointments, live token queues, prescriptions, records and billing on one platform, with WhatsApp booking for patients. Free clinic website; full access from ₹7,000 a year."
          link={{ label: "Discover MyClinic", href: "/product" }}
          slug="home-myclinic" alt="MyClinic's day at a glance: appointments, check-ins, bookings by hour and the patient queue"
          media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} html={clinicDashboard()} /></div>} />

        <Pair n={1} id="freshworks" label="Freshworks partner" title="One customer view across every channel"
          lead="As a registered Freshworks partner, we implement Freshdesk, Freshsales and Freshservice, migrate your history without downtime and connect email, WhatsApp and commerce."
          link={{ label: "See our Freshworks practice", href: "/partnership" }}
          alt="Freshworks connected to Gmail, WhatsApp, Instagram, Facebook, Shopify and website chat"
          media={<div className="dg" data-diagram={freshworksHub} />} />

        <Statement id="approach" label="Our approach" by="The MyEnum engineering team">
          We measure success by what your system does <em>after launch</em>: the hours it saves, the customers it serves and the decisions it makes easier.
        </Statement>

        <Block id="delivery" label="Delivery model" title="A delivery process built for certainty"
          lead="Clear scope, visible progress and a production-ready result at every stage.">
          <Steps items={[
            { title: "Discover and define", text: "Workshops with your stakeholders produce a scoped roadmap, architecture and a written estimate." },
            { title: "Engineer and validate", text: "Two-week sprints, automated testing and a working release you review at the end of each one." },
            { title: "Launch and operate", text: "Managed deployment, monitoring, security updates and continuous improvement after go-live." },
          ]} />
        </Block>

        <Block id="clients" dark label="Clients" title="Trusted by growing organisations"
          lead="Healthcare providers, manufacturers, retailers, schools and service firms rely on systems we have built.">
          <ClientTiles />
        </Block>

        <Block id="faq" title="Frequently asked questions" lead="What leadership teams ask before engaging us."
          aside={<a className="bn-btn bn-btn--ink" href="/contact">Ask our team</a>}>
          <Faq items={HOME_FAQ} />
        </Block>
      </main>
    </>
  );
}
