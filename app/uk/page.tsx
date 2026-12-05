import type { Metadata } from "next";
import { getMergedKeywords } from "@/src/seo/defaultKeywords";
import { RegionPage, type Region } from "@/components/site/RegionPage";

export const metadata: Metadata = {
  title: "Software Development Company in UK | MyEnum Agency - London, Manchester, Birmingham",
  description: "Leading software development company serving the UK market. Custom software, web development, mobile apps, and digital marketing for businesses in London, Manchester, Birmingham, and across the United Kingdom.",
  keywords: getMergedKeywords('/uk'),
};

const REGION: Region = {
  "name": "United Kingdom",
  "h1": "Software development for the UK",
  "lead": "Custom software, websites, apps and marketing for UK companies, from a team 4.5 hours ahead that works while you sleep.",
  "cities": [
    [
      "London",
      "Enterprise and fintech software"
    ],
    [
      "Manchester",
      "Startup and scale-up support"
    ],
    [
      "Birmingham",
      "Manufacturing and retail software"
    ],
    [
      "Edinburgh",
      "Financial and tourism tech"
    ],
    [
      "Bristol",
      "Digital agencies and media tech"
    ],
    [
      "Leeds",
      "Professional services software"
    ]
  ],
  "focusH2": "Our work for UK clients",
  "work": [
    [
      "Fintech software",
      "Finance tools built with security first."
    ],
    [
      "E-commerce",
      "Online stores and retail systems."
    ],
    [
      "Healthcare IT",
      "Software for clinics and care providers."
    ],
    [
      "Education technology",
      "Learning platforms and school systems."
    ],
    [
      "Local SEO",
      "Found by buyers across the UK."
    ],
    [
      ".co.uk websites",
      "Fast sites for the UK market."
    ]
  ],
  "statementLabel": "Why a team in India",
  "statement": [
    "We are 4.5 hours ahead, so the work you send at the end of your day is ",
    "done by your morning",
    ", and we handle data to GDPR standards."
  ],
  "hub": "MyEnum, India",
  "mode": "Video",
  "note": {
    "title": "Overnight release",
    "chip": "Ready",
    "lines": [
      [
        "Sent",
        "18:00 London"
      ],
      [
        "Built",
        "in India overnight"
      ],
      [
        "Ready",
        "by 09:00 London"
      ]
    ]
  }
};

export default function UkPage() {
  return <RegionPage r={REGION} slug="uk-hero" />;
}
