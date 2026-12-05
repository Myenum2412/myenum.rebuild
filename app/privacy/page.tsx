import type { Metadata } from "next";
import { getMergedKeywords } from "@/src/seo/defaultKeywords";
import { LegalPage } from "@/components/site/LegalPage";
import privacy from "@/lib/legal/privacy.json";

export const metadata: Metadata = {
  title: "Privacy Policy | MyEnum Agency - Data Protection & Privacy Statement",
  description: "MyEnum Agency Privacy Policy. Learn how we collect, use, store, and protect your personal information. We are committed to data protection and privacy compliance.",
  keywords: getMergedKeywords("/privacy"),
};

export default function PrivacyPolicy() {
  return <LegalPage title="Privacy policy" date="15 September 2025" blocks={privacy as [never, string][]} />;
}
