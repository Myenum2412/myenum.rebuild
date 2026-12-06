import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { HeroPair, Pair, Block, Cards, Statement, Faq } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { clinicDashboard, whatsappBooking, clinicInvoice } from "@/lib/dashboards";

export const metadata: Metadata = {
  ...pageMeta("/product", "MyClinic by MyEnum | Clinic & Dental Management Software",
    "MyClinic is clinic and dental management software: WhatsApp booking and reminders, records, prescriptions, billing and a patient portal. Free trial."),
  keywords: ["MyClinic", "clinic management software", "WhatsApp appointment booking", "OPD token queue", "digital prescription software", "EMR software India", "clinic billing software", "doctor appointment system", "healthcare software India"],
};

/* hero + facts · #platform · #dental · #booking · #prescriptions · #records · #billing · #pricing · #security · #outcome · #faq
   Content follows the live product at myclinic.myenum.in (features, pricing, security). */

/* SoftwareApplication markup names MyClinic as a product published by the MyEnum organization
   (declared in app/layout.tsx), so search and AI engines connect the two. Prices match
   myclinic.myenum.in/pricing (frontend/lib/pricing.ts in the MyClinics repo). No rating is
   given because there are no collected reviews to cite. */
const SOFTWARE = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://myenum.in/product#software",
  name: "MyClinic",
  alternateName: "MyClinic by MyEnum",
  url: "https://myclinic.myenum.in",
  description: "Clinic and dental clinic management software: WhatsApp booking and reminders, OPD token queue, digital prescriptions, patient records, billing, reports and a patient portal.",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Clinic management software",
  operatingSystem: "Web browser, Android",
  publisher: { "@id": "https://myenum.in/#organization" },
  offers: [
    { "@type": "Offer", name: "Website", price: 0, priceCurrency: "INR", url: "https://myclinic.myenum.in/pricing" },
    { "@type": "Offer", name: "Full access, 1 year", price: 7000, priceCurrency: "INR", url: "https://myclinic.myenum.in/pricing" },
    { "@type": "Offer", name: "Full access, 3 years", price: 18000, priceCurrency: "INR", url: "https://myclinic.myenum.in/pricing" },
    { "@type": "Offer", name: "Lifetime access", price: 60000, priceCurrency: "INR", url: "https://myclinic.myenum.in/pricing" },
  ],
};

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

const SITE = "https://myclinic.myenum.in";
const TRIAL = { label: "Start free trial", href: `${SITE}/signup/clinic` };

const rx = `<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head"><div class="ui-title">Prescription · Fever</div><span class="ui-spacer"></span><div class="ui-meta">PDF on WhatsApp</div></div>
  <ul class="ui-checks__list">
    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Paracetamol 650 mg · 1-0-1 · 3 days</span></li>
    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Cetirizine 10 mg · 0-0-1 · 5 days</span></li>
    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">ORS sachet · after each loose stool</span></li>
    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Signed on your letterhead, sent to the patient</span></li>
  </ul>
</div>`;

const patients = `<div class="ui ui-panel ui-search" data-ui="search">
  <div class="ui-search__field"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-search__q"><span data-search-q>meena</span><i class="ui-search__caret"></i></span><kbd class="ui-search__kbd">/</kbd></div>
  <div class="ui-search__group">Patients</div>
  <ul class="ui-search__list" data-search-list>
    <li class="ui-search__row is-sel"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg></span><span class="ui-search__t"><b>Meena</b> Sundar · 52 · diabetes</span><span class="ui-search__m">UHID 1042</span></li>
    <li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg></span><span class="ui-search__t"><b>Meena</b>kshi R. · 34 · thyroid</span><span class="ui-search__m">UHID 0877</span></li>
    <li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg></span><span class="ui-search__t">Baby of <b>Meena</b> V. · vaccination</span><span class="ui-search__m">UHID 1190</span></li>
  </ul>
  <div class="ui-search__foot"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> to move</span><span><kbd>Enter</kbd> to open</span></div>
</div>`;

export default function Page() {
  return (
    <main id="top" className="bn-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd([
        { name: "Home", href: "/" },
        { name: "MyClinic", href: "/product" },
      ]) }} />
      <HeroPair
        kicker="MyClinic · by MyEnum"
        h1="Run your whole clinic on one platform"
        lead="MyClinic is clinic management software for doctors and clinics in India: appointments, live token queues, prescriptions, records and billing, with WhatsApp booking for your patients."
        primary={TRIAL}
        secondary={{ label: "See pricing", href: "#pricing" }}
        trust={["Free clinic website", "Full access from ₹7,000 a year", "No card needed to start"]}
        slug="product-hero" alt="MyClinic's day at a glance: appointments, check-ins, bookings by hour and the patient queue"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} html={clinicDashboard()} /></div>}
        facts={[
          ["Live the same day", "Create your clinic online and take bookings today"],
          ["Browser and Android", "Works on PCs, laptops, tablets and phones"],
          ["Your own Clinic ID", "Each clinic's patient data kept separate"],
        ]}
        reveal={false}
      />

      <Block id="platform" label="Platform" title="Everything your clinic runs on, in one place"
        lead="For single-doctor clinics, dental and specialty practices, polyclinics and multi-branch groups."
        aside={<a className="bn-btn bn-btn--line" href={`${SITE}/features`}>All features</a>}>
        <Cards cols={4} items={[
          { icon: "clock", title: "OPD token queue", text: "Walk-ins and bookings in one live queue per doctor, with a WhatsApp token and queue link for every patient." },
          { icon: "phone", title: "WhatsApp booking", text: "Patients book, confirm and reschedule on WhatsApp, with no double bookings and automatic reminders." },
          { icon: "health", title: "Digital prescriptions", text: "Drug autocomplete, dosage shortcuts and your letterhead, printed or sent as a PDF on WhatsApp." },
          { icon: "users", title: "EMR and records", text: "Prescriptions, lab reports, vitals and allergies on one timeline, found by name, mobile or UHID." },
          { icon: "cart", title: "Billing and payments", text: "Itemised invoices for consultations, procedures and pharmacy, paid by UPI QR, Razorpay link, card or cash." },
          { icon: "store", title: "Clinic pharmacy", text: "Medicine stock by batch, with expiry and low-stock alerts, dispensing and billing." },
          { icon: "spark", title: "AI assistant", text: "Answers patient questions from your clinic's own information and books real slots." },
          { icon: "globe", title: "Free clinic website", text: "A Google-ready page with timings, services, reviews, map and WhatsApp booking." },
        ]} />
      </Block>

      <Block id="dental" label="Dental clinics" title="Dental clinic management software, built in"
        lead="Dental practices get a tooth chart for adult and primary teeth, X-ray records in the patient file, per-dentist schedules and WhatsApp reminders the evening before and an hour before each visit. Patients given portal access can sign in to see their appointments, prescriptions and bills, and each dentist gets a separate login."
        aside={<a className="bn-btn bn-btn--line" href={`${SITE}/specialties/dental-clinic-software`}>MyClinic for dentists</a>}>
        <Cards cols={4} items={[
          { icon: "book", title: "What dental software does", text: "What dental clinic management software covers, and whether it is worth paying for.", href: `${SITE}/blog/what-is-dental-clinic-management-software`, go: "Read the guide" },
          { icon: "clock", title: "Fewer missed appointments", text: "How reminders, confirmations and recall messages reduce no-shows in a dental clinic.", href: `${SITE}/blog/reduce-missed-dental-appointments`, go: "Read the guide" },
          { icon: "users", title: "Several dentists, one clinic", text: "Separate schedules and logins for each dentist without double bookings.", href: `${SITE}/blog/manage-multiple-dentists-in-one-clinic`, go: "Read the guide" },
          { icon: "check", title: "Choosing dental software", text: "What to check before you buy, and what dental software costs in India.", href: `${SITE}/blog/how-to-choose-dental-clinic-software`, go: "Read the checklist" },
          { icon: "spark", title: "Dental clinic automation", text: "Which reminders, recalls and messages to automate first, and what to keep personal.", href: `${SITE}/blog/dental-clinic-automation`, go: "Read the guide" },
          { icon: "headset", title: "Front desk software", text: "A timed demo test for your receptionist before you buy dental software.", href: `${SITE}/blog/dental-front-desk-software`, go: "Read the guide" },
          { icon: "shield", title: "Dental patient portal", text: "What patients use a portal for, privacy rules in India and how to set it up.", href: `${SITE}/blog/dental-patient-portal`, go: "Read the guide" },
          { icon: "cart", title: "Dental software prices", text: "What dental clinic software costs in India, and how pricing models compare.", href: `${SITE}/blog/dental-software-price-india`, go: "Compare prices" },
        ]} />
      </Block>

      <Pair n={2} id="booking" label="WhatsApp booking" title="Patients book on WhatsApp, and the queue runs itself"
        lead="Each booking gets a token and a live queue link. Reminders go out at 6 PM the evening before and 1 hour before, so fewer patients miss their slot."
        link={TRIAL}
        alt="A patient booking a 10:30 slot on WhatsApp and receiving token 14"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(440)} html={whatsappBooking()} /></div>} />

      <Pair n={1} id="prescriptions" label="Prescriptions" title="A signed prescription in under 30 seconds"
        lead="Drug autocomplete and dosage shortcuts fill the prescription, and it prints on A4, A5 or your letterhead, or reaches the patient as a PDF on WhatsApp."
        alt="A fever prescription with three medicines, signed and sent to the patient"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(400)} html={rx} /></div>} />

      <Pair n={2} id="records" label="Patient records" title="Every visit, report and allergy on one timeline"
        lead="Search by name, mobile number or UHID and the full history opens. Moving from Excel or CSV? Records are typically migrated within 24 to 48 hours."
        alt="MyClinic's patient search finding three patients named Meena by UHID"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(400)} html={patients} /></div>} />

      <Pair n={1} id="billing" label="Billing" title="Bill in seconds, get paid by UPI"
        lead="Consultations, procedures and pharmacy sales on one itemised invoice, with UPI QR, Razorpay payment links, WhatsApp receipts, thermal printing and Excel or PDF exports."
        alt="An itemised clinic invoice paid by UPI, with the receipt sent on WhatsApp"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(440)} html={clinicInvoice()} /></div>} />

      <Block id="pricing" label="Pricing" title="Simple plans, priced for Indian clinics"
        lead="Start with a free trial. No card or payment at signup, and no setup fee."
        aside={<a className="bn-btn bn-btn--line" href={`${SITE}/pricing`}>Full pricing</a>}>
        <Cards cols={4} items={[
          { icon: "globe", title: "Website · Free", text: "Your clinic website and booking page, with no payment needed.", points: ["yourclinic.myenum.in", "Timings, services and map"], href: TRIAL.href, go: "Create free website" },
          { icon: "check", title: "Full access · ₹7,000 a year", text: "About ₹583 a month, billed yearly. The plan most clinics pick.", points: ["Booking and token queue", "Prescriptions, EMR, billing", "AI assistant"], href: TRIAL.href, go: "Start free trial" },
          { icon: "shield", title: "3 years · ₹18,000", text: "About ₹500 a month, billed once, saving ₹3,000.", points: ["Everything in full access", "Price locked for the term"], href: TRIAL.href, go: "Start free trial" },
          { icon: "building", title: "Lifetime · ₹60,000", text: "One payment for one clinic, with no renewals.", points: ["Everything in full access", "Price locked for life"], href: TRIAL.href, go: "Start free trial" },
        ]} />
      </Block>

      <Block id="security" label="Security" title="Patient data, kept private and in your control">
        <Cards cols={4} items={[
          { icon: "shield", title: "Encrypted", text: "Records are encrypted at rest and in transit." },
          { icon: "users", title: "Role-based access", text: "Reception, nurses, billing and lab staff see only what their role needs." },
          { icon: "building", title: "One tenant per clinic", text: "Your Clinic ID keeps your patients' data apart from every other clinic." },
          { icon: "book", title: "DPDP Act 2023", text: "Designed around India's data protection law, with export to Excel or CSV at any time." },
        ]} />
      </Block>

      <Statement id="outcome" label="Built by MyEnum">
        Less time on paperwork, <em>more time with patients</em>, and one reliable record of every visit.
      </Statement>

      <Block id="faq" title="Frequently asked questions" lead="What clinics ask before switching to MyClinic."
        aside={<a className="bn-btn bn-btn--ink" href={TRIAL.href}>{TRIAL.label}</a>}>
        <Faq items={[
          ["Is MyClinic suitable for dental clinics?", "Yes. It has an FDI tooth chart for permanent and primary teeth, X-ray findings and image folders in the patient record, per-dentist schedules and logins, and WhatsApp reminders. It does not have chair-level scheduling or a lab-work tracker."],
          ["Who is MyClinic for?", "Independent doctors, dental and specialty clinics, polyclinics and multi-branch clinics in India, including general physicians, paediatricians, dermatologists, eye clinics, physiotherapy, Ayurveda and homeopathy."],
          ["How quickly can we start?", "The same day. Create your clinic online, get your Clinic ID automatically and start taking bookings; there is no setup fee and no card needed at signup."],
          ["Do we need to install anything?", "No. MyClinic runs in the browser on PCs, laptops, tablets and phones, and as an installable app on Android. Patients only need WhatsApp."],
          ["Can we bring our existing patient records?", "Yes. Send your records in Excel or CSV and they are typically migrated within 24 to 48 hours."],
          ["What does it connect to?", "WhatsApp Business, Razorpay, Google Calendar, Google Drive for backups, and GoDaddy for a custom domain on your clinic website."],
        ]} />
      </Block>
    </main>
  );
}
