import type { Metadata } from "next";
import { getMergedKeywords } from "@/src/seo/defaultKeywords";
import { HeroPair, Pair, List } from "@/components/site/Pair";
import { MAIN_ACTION } from "@/components/site/Arrow";

export const metadata: Metadata = {
  title: "Contact MyEnum | Schedule a Consultation",
  description: "Speak with MyEnum about enterprise software, digital products, Freshworks or growth programmes. Schedule a free consultation with a senior engineer.",
  keywords: getMergedKeywords("/contact"),
};

/* hero (the ways to reach us) · #enquiry the form. system.js checks the form and posts it to /api/contact (Resend). */

const SERVICES = [
  "Enterprise software", "Web platform", "Mobile product", "Digital commerce", "SaaS and cloud",
  "Freshworks implementation", "The Doctor Pro", "SEO and performance marketing", "UI and UX design",
  "Hosting and support", "Team extension", "Something else",
];

function Field({ id, label, error, full, children }: { id: string; label: string; error: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? "field field--full" : "field"}>
      <label htmlFor={id}>{label}</label>
      {children}
      <p className="field__error" id={`${id}-err`} hidden>{error}</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="Contact"
        h1="Let’s discuss your next initiative"
        lead="Tell us about the challenge you are solving. A senior member of our team will respond on the next working day to arrange a consultation."
        primary={{ label: MAIN_ACTION, href: "#enquiry" }}
        secondary={{ label: "Message on WhatsApp", href: "https://wa.me/919042376479" }}
        live flow alt="MyEnum contact details"
        media={<div className="bn-note"><List items={[
          { name: "Email", text: "developer@myenum.in", end: <a className="bn-link" href="mailto:developer@myenum.in">Write</a> },
          { name: "Phone and WhatsApp", text: "+91 90423 76479", end: <a className="bn-link" href="tel:+919042376479">Call</a> },
          { name: "Office hours", text: "Monday to Friday, 9:00 to 18:00 IST" },
          { name: "Meetings", text: "Video consultations for India, the UK and Germany; in person across Tamil Nadu and Kerala" },
        ]} /></div>}
      />

      <Pair n={1} id="enquiry" label="Consultation request" title="Schedule a free consultation"
        lead="Share a few details about your organisation and objectives. We will propose times for a call; the consultation and a written estimate are free of charge."
        live flow alt="The consultation form" media={
            <form className="form" action="/api/contact" method="post" data-endpoint="/api/contact"
              data-sent="Thank you. Your request has been received and we will email you with times for a consultation."
              data-failed="Not sent: the connection failed. Your words are still here; try again, or email developer@myenum.in." noValidate>
              <Field id="f-name" label="Full name" error="Write your name, at least 2 letters.">
                <input id="f-name" name="name" type="text" autoComplete="name" required minLength={2} aria-describedby="f-name-err" />
              </Field>
              <Field id="f-email" label="Work email" error="Write an email address with an @, like name@company.com.">
                <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
              </Field>
              <Field id="f-phone" label="Phone, with country code" error="Write a phone number, like +91 98765 43210.">
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" required pattern="[+]?[0-9 ]{7,}" defaultValue="+91 " aria-describedby="f-phone-err" />
              </Field>
              <Field id="f-location" label="City and country" error="Write your city and country, like Coimbatore, India.">
                <input id="f-location" name="location" type="text" autoComplete="address-level2" required aria-describedby="f-location-err" />
              </Field>
              <Field id="f-service" label="Area of interest" error="Choose what you need built." full>
                <select id="f-service" name="service" required defaultValue="" aria-describedby="f-service-err">
                  <option value="" disabled>Choose one</option>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field id="f-message" label="Project overview" error="Describe your project in a few words, at least 10 letters." full>
                <textarea id="f-message" name="message" required minLength={10} aria-describedby="f-message-err" />
              </Field>
              <div className="btn-row field--full"><button className="bn-btn bn-btn--ink bn-btn--lg" type="submit">{MAIN_ACTION}</button></div>
              <p className="form__status" role="status" data-form-status />
              
            </form>
        } />
    </main>
  );
}
