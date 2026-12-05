import type { Metadata } from "next";
import { getMergedKeywords } from "@/src/seo/defaultKeywords";
import { RegionPage, type Region } from "@/components/site/RegionPage";

export const metadata: Metadata = {
  title: "Software Development Company in Germany | MyEnum Agency - Berlin, Munich, Hamburg",
  description: "Professional software development company serving Germany. Custom software, web development, mobile apps, and digital marketing for businesses in Berlin, Munich, Hamburg, Frankfurt, and across Germany.",
  keywords: getMergedKeywords('/germany'),
};

const REGION: Region = {
  "name": "Germany",
  "h1": "Software development for Germany",
  "lead": "Custom software, websites, apps and marketing for German companies, built to GDPR and with German-speaking project managers.",
  "cities": [
    [
      "Berlin",
      "SaaS and fintech"
    ],
    [
      "Munich",
      "Enterprise and automotive software"
    ],
    [
      "Hamburg",
      "Media and logistics"
    ],
    [
      "Frankfurt",
      "Banking and fintech IT"
    ],
    [
      "Stuttgart",
      "Industrial software"
    ],
    [
      "Düsseldorf",
      "Consulting and retail tech"
    ]
  ],
  "focusH2": "Our work for German clients",
  "work": [
    [
      "Mittelstand digitalisation",
      "Paper and spreadsheets turned into software."
    ],
    [
      "Industry 4.0",
      "Software for connected factories."
    ],
    [
      "Automotive software",
      "Tools for suppliers and dealers."
    ],
    [
      "Fintech and banking IT",
      "Secure systems for finance."
    ],
    [
      "E-commerce for Germany",
      "Shops built for German buyers."
    ],
    [
      "Local SEO for Germany",
      "Found on Google.de."
    ]
  ],
  "statementLabel": "Why us in Germany",
  "statement": [
    "We work to DSGVO and GDPR, with German-speaking project managers, only ",
    "3.5 hours ahead",
    ", so calls happen in your working day."
  ],
  "hub": "MyEnum, India",
  "mode": "Video",
  "note": {
    "title": "Project call",
    "chip": "Booked",
    "lines": [
      [
        "Munich,",
        "enterprise software"
      ],
      [
        "Tuesday,",
        "10:00 CET"
      ],
      [
        "In",
        "German or English"
      ]
    ]
  }
};

export default function GermanyPage() {
  return <RegionPage r={REGION} slug="germany-hero" />;
}
