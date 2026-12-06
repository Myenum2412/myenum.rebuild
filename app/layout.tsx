import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
/* the kit (public/assets) draws the UI fragments, diagrams, icons, form checks and hover motion;
   imported here so Next bundles and minifies it with the page CSS into one stylesheet */
import "../public/assets/system.css";
import "../public/assets/ui/cards.css";
import "../public/assets/motion/motion.css";
import "../public/assets/icons/icon.css";
import "../public/assets/ui/base.css";
import "../public/assets/diagrams/diagram.css";
import "./site.css";
import { Analytics } from "@vercel/analytics/next";
import { SiteNav } from "@/components/site/SiteNav";
import { Closing } from "@/components/site/Closing";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { KitScripts } from "@/components/site/KitScripts";
import { GsapReveal } from "@/components/site/GsapReveal";

/* Look: a teal-black page (#0a1416) of rounded bento tiles, teal charcoal and cream, the logo's aqua
   teal accent (#38dcc6), Manrope headings, pill buttons. Tokens live at the top of app/site.css. */

const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", variable: "--font-manrope" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-jbmono" });

const SITE = "https://myenum.in";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a1416",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "MyEnum | Software Engineering & Digital Transformation Partner",
  description: "MyEnum designs, engineers and supports enterprise software, digital products and Freshworks solutions.",
  keywords: ["MyEnum", "software engineering company", "custom software development", "enterprise software", "web platform development", "mobile app development", "Freshworks partner", "digital transformation", "MyClinic", "clinic management software"],
  icons: { icon: "/iconc.webp", apple: "/iconc.webp" },
  openGraph: {
    type: "website", siteName: "MyEnum",
    title: "MyEnum | Software Engineering & Digital Transformation Partner",
    description: "Enterprise software, digital products and Freshworks solutions.",
    images: [{ url: "/iconc.webp", width: 500, height: 500, alt: "MyEnum" }],
  },
  twitter: { card: "summary", title: "MyEnum | Software Engineering Partner", description: "Enterprise software, digital products and Freshworks solutions." },
  robots: { index: true, follow: true },
};

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "MyEnum",
  alternateName: "MyEnum Agency",
  url: SITE,
  logo: `${SITE}/iconc.webp`,
  description: "Software engineering company delivering enterprise software, digital products and Freshworks solutions.",
  foundingDate: "2020",
  email: "developer@myenum.in",
  telephone: "+919042376479",
  address: { "@type": "PostalAddress", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  areaServed: [
    { "@type": "Country", name: "India" }
  ],
  contactPoint: {
    "@type": "ContactPoint", contactType: "sales", telephone: "+919042376479", email: "developer@myenum.in",
    availableLanguage: ["English", "Tamil", "Hindi"],
    hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
  },
  /* MyClinic is MyEnum's product; naming it here ties the two entities together for search
     engines and AI answer engines. */
  brand: { "@type": "Brand", name: "MyClinic", url: "https://myclinic.myenum.in" },
  sameAs: [
    "https://www.facebook.com/p/My-enum-61572140267076/",
    "https://www.instagram.com/myenum.in/",
    "https://in.linkedin.com/company/myenum-am"
  ],
  knowsAbout: [
    "Enterprise software development",
    "Web platform engineering",
    "Mobile app development",
    "Freshworks implementation",
    "Digital transformation",
    "Cloud architecture",
    "Business automation",
    "Healthcare software"
  ],
  makesOffer: [
    { "@type": "Offer", name: "Enterprise software development", description: "ERP, CRM, inventory and workflow platforms built around your processes" },
    { "@type": "Offer", name: "Web platform development", description: "High-performance corporate sites, portals and web applications" },
    { "@type": "Offer", name: "Mobile app development", description: "Native-quality Android and iOS apps" },
    { "@type": "Offer", name: "Freshworks implementation", description: "Freshdesk, Freshsales and Freshservice implementation and migration" }
  ]
};

const WEB_SITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: "MyEnum",
  description: "Software engineering company delivering enterprise software, digital products and Freshworks solutions.",
  publisher: { "@id": `${SITE}/#organization` },
  inLanguage: "en-IN",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE}/search?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${mono.variable}`} data-type="software" data-radius="soft" data-buttons="pill" data-motion="" suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEB_SITE) }} />
      </head>
      <body>
        <div className="bn-root">
          <div className="bn-wrap">
            <SiteNav />
            {children}
            <Closing />
          </div>
        </div>
        <ScrollReveal />
        <KitScripts />
        <GsapReveal />
        <Analytics mode="production" />
      </body>
    </html>
  );
}
