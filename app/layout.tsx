import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./site.css";
import Script from "next/script";
import { Analytics } from '@vercel/analytics/next';
import { SiteNav } from "@/components/site/SiteNav";
import { Closing } from "@/components/site/Closing";
import { KitScripts } from "@/components/site/KitScripts";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a1416",
};

/* Look: a dark page (#0a1416) of rounded bento tiles, charcoal and cream, the logo's aqua teal
   accent (#38dcc6), Manrope 800 headings, pill buttons. The page shell lives in app/site.css; the kit in
   public/assets still draws the UI fragments, diagrams, icons, form checks and hover motion, and
   takes its colours from the tokens below. */
const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/diagrams/diagram.css",
];
const ROOT_TOKENS = `:root {
  --p-bg: #0a1416; --p-surface: #132224; --p-ink: #f4f2e9; --p-muted: #9db3b2;
  --p-accent: #38dcc6; --p-accent-ink: #0c1a1c; --p-action: #38dcc6; --p-action-ink: #0c1a1c;
  --p-inv-bg: #f4f2e9; --p-inv-surface: #e2ebe6; --p-inv-ink: #0c1a1c; --p-inv-muted: #4a5e61;
  --p-inv-accent: #1f6f7c; --p-inv-accent-ink: #f4f2e9; --p-inv-action: #0c1a1c; --p-inv-action-ink: #f4f2e9;
  --font-display: "Manrope", system-ui, sans-serif;
  --font-text: "Manrope", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 800;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.04em;
}`;

export const metadata: Metadata = {
  title: "MyEnum Agency | Best Software Development Company India & Global",
  description: "Top-rated software development company offering custom software, SaaS products, web development, mobile apps, and digital marketing services globally. Get free quote today!",
  keywords: ["software development company", "best software development company", "custom software development", "SaaS development company", "web development company India", "mobile app development company", "digital marketing services", "SEO agency India", "software development company Kerala", "web development Kerala", "software development company Bangalore", "software development UK", "software development Germany", "software development USA", "SaaS product development", "enterprise software solutions", "startup software development", "e-commerce website development", "UI UX design services", "React development services", "Node.js development services", "Python development services", "AI development company", "machine learning development", "cloud computing services", "The Doctor Pro", "clinic management software", "hospital management system"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MyEnum Agency",
    "alternateName": "MyEnum Digital Agency",
    "url": "https://myenum.in",
    "logo": "https://myenum.in/iconc.webp",
    "description": "Premium software development and digital marketing agency in India. Specializing in custom software, SaaS products, web development, and digital marketing services.",
    "foundingDate": "2020",
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "minValue": 10,
      "maxValue": 50
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN",
      "addressRegion": "Tamil Nadu"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "+919042376479",
      "availableLanguage": ["English", "Tamil", "Hindi"]
    },
    "sameAs": [
      "https://www.facebook.com/p/My-enum-61572140267076/",
      "https://www.instagram.com/myenum.in/",
      "https://in.linkedin.com/company/myenum-am"
    ],
    "areaServed": [
      { "@type": "Country", "name": "India" },
      { "@type": "Country", "name": "United Arab Emirates" },
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "Country", "name": "Germany" }
    ],
    "serviceType": [
      "Software Development",
      "Web Development",
      "Mobile App Development",
      "Digital Marketing",
      "SaaS Development",
      "E-commerce Solutions"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "MyEnum Agency",
    "image": "https://myenum.in/iconc.webp",
    "url": "https://myenum.in",
    "telephone": "+919042376479",
    "email": "developer@myenum.in",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN",
      "addressRegion": "Tamil Nadu"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "11.6643",
      "longitude": "78.1460"
    },
    "openingHours": ["Mo-Fr 09:00-18:00"],
    "priceRange": "$$",
    "areaServed": [
      { "@type": "State", "name": "Tamil Nadu" },
      { "@type": "State", "name": "Kerala" },
      { "@type": "State", "name": "Karnataka" },
      { "@type": "Country", "name": "India" },
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "Country", "name": "Germany" }
    ],
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": "11.6643",
        "longitude": "78.1460"
      },
      "geoRadius": "500 km"
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "Offer",
        "position": 1,
        "name": "Custom Software Development",
        "description": "Enterprise-grade custom software solutions tailored to your business needs. Includes ERP, CRM, and business automation software.",
        "provider": {
          "@type": "Organization",
          "name": "MyEnum Agency",
          "url": "https://myenum.in"
        },
        "areaServed": ["IN", "UK", "DE", "US"],
        "serviceType": "SoftwareDevelopment"
      },
      {
        "@type": "Offer",
        "position": 2,
        "name": "Web Development",
        "description": "Professional website and web application development using modern technologies like React, Next.js, Node.js, and more.",
        "provider": {
          "@type": "Organization",
          "name": "MyEnum Agency",
          "url": "https://myenum.in"
        },
        "areaServed": ["IN", "UK", "DE", "US"],
        "serviceType": "WebDevelopment"
      },
      {
        "@type": "Offer",
        "position": 3,
        "name": "Mobile App Development",
        "description": "Native and cross-platform mobile app development for iOS and Android. Flutter, React Native, and native development.",
        "provider": {
          "@type": "Organization",
          "name": "MyEnum Agency",
          "url": "https://myenum.in"
        },
        "areaServed": ["IN", "UK", "DE", "US"],
        "serviceType": "MobileApplicationDevelopment"
      },
      {
        "@type": "Offer",
        "position": 4,
        "name": "Digital Marketing Services",
        "description": "Comprehensive digital marketing including SEO, PPC, social media marketing, content marketing, and lead generation.",
        "provider": {
          "@type": "Organization",
          "name": "MyEnum Agency",
          "url": "https://myenum.in"
        },
        "areaServed": ["IN", "UK", "DE", "US"],
        "serviceType": "DigitalMarketing"
      },
      {
        "@type": "Offer",
        "position": 5,
        "name": "SaaS Product Development",
        "description": "Build and launch your SaaS products with cloud-native architecture, subscription billing, and multi-tenancy support.",
        "provider": {
          "@type": "Organization",
          "name": "MyEnum Agency",
          "url": "https://myenum.in"
        },
        "areaServed": ["IN", "UK", "DE", "US"],
        "serviceType": "SaaSDevelopment"
      },
      {
        "@type": "Offer",
        "position": 6,
        "name": "E-commerce Solutions",
        "description": "Full e-commerce development including Shopify, WooCommerce, Magento, and custom solutions with payment integration.",
        "provider": {
          "@type": "Organization",
          "name": "MyEnum Agency",
          "url": "https://myenum.in"
        },
        "areaServed": ["IN", "UK", "DE", "US"],
        "serviceType": "EcommerceDevelopment"
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What services does MyEnum Agency offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "MyEnum Agency offers comprehensive software development services including custom software development, web development, mobile app development, SaaS product development, e-commerce solutions, and digital marketing services."
        }
      },
      {
        "@type": "Question",
        "name": "Do you serve clients in Tamil Nadu and Kerala?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we proudly serve clients across Tamil Nadu (including Chennai, Coimbatore, Madurai) and Kerala (including Kochi, Trivandrum, Calicut). We also offer on-site consultations in these regions."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer services in UK and Germany?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide software development and digital marketing services to clients in the UK (including London, Manchester, Birmingham) and Germany (including Berlin, Munich, Frankfurt). We work with international clients remotely and can arrange on-site visits."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to develop a custom software or website?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Development timelines vary based on project complexity. A simple website takes 2-4 weeks, while complex custom software or mobile apps typically take 2-6 months. We provide detailed timelines after requirements gathering."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer digital marketing services for local businesses?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we specialize in local SEO and digital marketing for businesses in Tamil Nadu, Kerala, and Karnataka. We help local businesses improve their online presence and generate leads."
        }
      },
      {
        "@type": "Question",
        "name": "What is your pricing structure?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer flexible pricing models including project-based quotes, hourly rates, and dedicated team engagements. Contact us for a free consultation and customized quote based on your requirements."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://myenum.in/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://myenum.in/services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Contact",
        "item": "https://myenum.in/contact"
      }
    ]
  };

  const allSchemas = [organizationSchema, localBusinessSchema, serviceSchema, faqSchema, breadcrumbSchema];

  return (
    <html lang="en" data-type="software" data-radius="soft" data-buttons="pill" data-motion="" suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" />
        {KIT_CSS.map((href) => <link key={href} rel="stylesheet" href={href} />)}
        <style dangerouslySetInnerHTML={{ __html: ROOT_TOKENS }} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)" }} />
      </head>
      <body>
        <div className="bn-root">
          <div className="bn-wrap">
            <SiteNav />
            {children}
            <Closing />
          </div>
        </div>
        <KitScripts />
        <Analytics mode="production" />

        {allSchemas.map((schema, index) => (
          <Script
            key={`schema-${index}`}
            id={`schema-org-${index}`}
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}

        <Script id="clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "svumhdjdy5");
          `}
        </Script>

        <Script
          id="ahrefs-analytics"
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="K/mXjnOi6MxGC51EZCroJg"
          strategy="lazyOnload"
        />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DE486L9YQ8"
          strategy="afterInteractive"
        />
        <Script id="ga-script" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DE486L9YQ8');
          `}
        </Script>
      </body>
    </html>
  );
}
