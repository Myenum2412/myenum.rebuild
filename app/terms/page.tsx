import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";
import terms from "@/lib/legal/terms.json";

export const metadata: Metadata = {
  ...pageMeta("/terms", "Terms and Conditions | MyEnum",
    "MyEnum's terms for software and web development services: payment terms, intellectual property, confidentiality and warranties."),
  keywords: ["MyEnum terms","terms and conditions","service agreement","software development terms","web development agreement","payment terms","intellectual property rights","confidentiality agreement","warranty policy","IT services terms India"],
};

export default function TermsAndConditions() {
  return <LegalPage title="Terms and conditions" date="15 September 2025" blocks={terms as [never, string][]} />;
}
