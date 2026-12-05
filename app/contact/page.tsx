import type { Metadata } from "next";
import { getMergedKeywords } from "@/src/seo/defaultKeywords";
import { HeroPair, Pair, List } from "@/components/site/Pair";
import { MAIN_ACTION } from "@/components/site/Arrow";

export const metadata: Metadata = {
  title: "Contact MyEnum Agency | Get Free Consultation for Software & Digital Marketing",
  description: "Contact MyEnum Agency for custom software development, web development, mobile apps, and digital marketing services. Get free consultation today! Reach us for projects in India, UAE, USA, UK, and globally.",
  keywords: getMergedKeywords("/contact"),
};

/* hero (the ways to reach us) · #enquiry the form. system.js checks the form and posts it to /api/contact (Resend). */

const SERVICES = [
  "Website development", "E-commerce development", "Software development", "Mobile app development",
  "Digital marketing", "SEO", "Social media management", "Content writing", "Graphic design", "UI and UX design",
  "Web hosting and maintenance", "Payment gateway integration", "Freshworks setup", "Something else",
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
        kicker="Replies on working days"
        h1="Contact MyEnum in Tamil Nadu"
        lead="Email, call or WhatsApp us, or send the form below. Monday to Friday, 9:00 to 18:00 IST."
        primary={{ label: MAIN_ACTION, href: "#enquiry" }}
        secondary={{ label: "Chat on WhatsApp", href: "https://wa.me/919042376479" }}
        live flow alt="MyEnum contact details"
        media={<div className="bn-note"><List items={[
          { name: "Email", text: "developer@myenum.in", end: <a className="bn-link" href="mailto:developer@myenum.in">Write</a> },
          { name: "Phone and WhatsApp", text: "+91 90423 76479", end: <a className="bn-link" href="tel:+919042376479">Call</a> },
          { name: "Hours", text: "Monday to Friday, 9:00 to 18:00 IST" },
          { name: "Meetings", text: "Video calls for India, the UK and Germany; in person across Tamil Nadu and Kerala" },
        ]} /></div>}
      />

      <Pair n={1} id="enquiry" label="Free first call" title={MAIN_ACTION}
        lead="Tell us what you want built. We reply with times for a first call, and the call and the quote are free."
        live flow alt="The consultation form" media={
            <form className="form" action="/api/contact" method="post" data-endpoint="/api/contact"
              data-sent="Your consultation request is in. We will email you with times for a call."
              data-failed="Not sent: the connection failed. Your words are still here; try again, or email developer@myenum.in." noValidate>
              <Field id="f-name" label="Your name" error="Write your name, at least 2 letters.">
                <input id="f-name" name="name" type="text" autoComplete="name" required minLength={2} aria-describedby="f-name-err" />
              </Field>
              <Field id="f-email" label="Email" error="Write an email address with an @, like name@company.com.">
                <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
              </Field>
              <Field id="f-phone" label="Phone, with country code" error="Write a phone number, like +91 98765 43210.">
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" required pattern="[+]?[0-9 ]{7,}" defaultValue="+91 " aria-describedby="f-phone-err" />
              </Field>
              <Field id="f-location" label="City and country" error="Write where you are, like Coimbatore, India.">
                <input id="f-location" name="location" type="text" autoComplete="address-level2" required aria-describedby="f-location-err" />
              </Field>
              <Field id="f-service" label="What you need" error="Choose what you need built." full>
                <select id="f-service" name="service" required defaultValue="" aria-describedby="f-service-err">
                  <option value="" disabled>Choose one</option>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field id="f-message" label="About your project" error="Write a few words about the project, at least 10 letters." full>
                <textarea id="f-message" name="message" required minLength={10} aria-describedby="f-message-err" />
              </Field>
              <div className="btn-row field--full"><button className="bn-btn bn-btn--ink bn-btn--lg" type="submit">{MAIN_ACTION}</button></div>
              <p className="form__status" role="status" data-form-status />
              
            </form>
        } />
    </main>
  );
}
