import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";
import privacy from "@/lib/legal/privacy.json";

export const metadata: Metadata = {
  ...pageMeta("/privacy", "Privacy Policy | MyEnum",
    "How MyEnum collects, uses, stores and protects personal information, and the choices you have about your data."),
};

export default function PrivacyPolicy() {
  return <LegalPage title="Privacy policy" date="15 September 2025" blocks={privacy as [never, string][]} />;
}
