import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import terms from "@/lib/legal/terms.json";

export const metadata: Metadata = {
  title: "Terms and Conditions | MyEnum Agency - Service Agreement",
  description: "MyEnum Agency Terms and Conditions. Read our service agreement, payment terms, intellectual property rights, confidentiality, and warranty policies for software and web development services.",
  keywords: ["MyEnum terms","terms and conditions","service agreement","software development terms","web development agreement","payment terms","intellectual property rights","confidentiality agreement","warranty policy","IT services terms India"],
};

export default function TermsAndConditions() {
  return <LegalPage title="Terms and conditions" date="15 September 2025" blocks={terms as [never, string][]} />;
}
