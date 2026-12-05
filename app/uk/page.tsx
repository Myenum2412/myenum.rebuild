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
  "h1": "Software engineering for UK organisations",
  "lead": "Enterprise software, digital products and growth programmes for UK businesses, delivered by a team whose working day runs ahead of yours, so progress is waiting each morning.",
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
  "focusH2": "Sectors we serve in the UK",
  "work": [
    [
      "Fintech software",
      "Secure financial platforms and internal tools."
    ],
    [
      "E-commerce",
      "Commerce platforms and retail operations systems."
    ],
    [
      "Healthcare IT",
      "Practice and care management software."
    ],
    [
      "Education technology",
      "Learning platforms and school administration."
    ],
    [
      "Search visibility",
      "Local and national SEO for UK buyers."
    ],
    [
      "Corporate websites",
      "High-performance .co.uk sites."
    ]
  ],
  "statementLabel": "A delivery model that works around the clock",
  "statement": [
    "Our team is 4.5 hours ahead of London, so the work you brief at the end of your day is ",
    "done by your morning",
    ", with data handled to GDPR standards."
  ],
  "hub": "MyEnum, India",
  "mode": "Video",
  "tz": { "city": "London", "ahead": 4.5 },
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
