import type { Metadata } from "next";
import { HeroPair, Pair, Block, Cards, Statement, Faq } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { clinicCalendar, storeStat } from "@/lib/fragments";
import { clinicDashboard } from "@/lib/dashboards";

export const metadata: Metadata = {
  title: "The Doctor Pro | Clinic Management Platform by MyEnum",
  description: "The Doctor Pro unifies appointments, patient records, prescriptions and reporting in one secure platform for clinics, engineered and supported by MyEnum.",
  keywords: ["Doctor Pro", "clinic management software", "EMR software", "hospital management system", "doctor appointment system", "patient management software", "healthcare software India"],
};

/* hero + facts · #platform · #patients · #prescriptions · #reports · #schedule · #outcome · #faq */

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

const DEMO = { label: "Request a demo", href: "/contact#enquiry" };

const rx = `<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head"><div class="ui-title">Saved prescription · Fever</div><span class="ui-spacer"></span><div class="ui-meta">3 medicines</div></div>
  <ul class="ui-checks__list">
    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Paracetamol 650 mg · 1-0-1 · 3 days</span></li>
    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Cetirizine 10 mg · 0-0-1 · 5 days</span></li>
    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">ORS sachet · after each loose stool</span></li>
    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Saved to your favourites</span></li>
  </ul>
</div>`;

const patients = `<div class="ui ui-panel ui-search" data-ui="search">
  <div class="ui-search__field"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-search__q"><span data-search-q>meena</span><i class="ui-search__caret"></i></span><kbd class="ui-search__kbd">/</kbd></div>
  <div class="ui-search__group">Patients</div>
  <ul class="ui-search__list" data-search-list>
    <li class="ui-search__row is-sel"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg></span><span class="ui-search__t"><b>Meena</b> Sundar · 52 · diabetes</span><span class="ui-search__m">6 visits</span></li>
    <li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg></span><span class="ui-search__t"><b>Meena</b>kshi R. · 34 · thyroid</span><span class="ui-search__m">2 visits</span></li>
    <li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg></span><span class="ui-search__t">Baby of <b>Meena</b> V. · vaccination</span><span class="ui-search__m">1 visit</span></li>
  </ul>
  <div class="ui-search__foot"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> to move</span><span><kbd>Enter</kbd> to open</span></div>
</div>`;

const visits = storeStat()
  .replace("Orders paid by UPI", "Patients seen")
  .replace('data-from="142" data-to="186"', 'data-from="268" data-to="312"')
  .replace(">186<", ">312<");

export default function Page() {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker="The Doctor Pro · by MyEnum"
        h1="The clinic management platform built for modern practice"
        lead="The Doctor Pro unifies appointments, patient records, prescriptions and reporting in one secure workspace, so the front desk and the doctor run the day from the same screen."
        primary={DEMO}
        secondary={{ label: "Explore the platform", href: "#platform" }}
        slug="product-hero" alt="The Doctor Pro's day at a glance: appointments, waiting time, bookings by hour and the patient queue"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} html={clinicDashboard()} /></div>}
        facts={[
          ["One workspace", "Front desk and doctor share one live schedule"],
          ["Engineered in-house", "Supported directly by the team that built it"],
          ["Guided demo", "Configured around your clinic's own workflow"],
        ]}
      />

      <Block id="platform" label="Platform" title="Everything a clinic runs on, in one place">
        <Cards cols={4} items={[
          { icon: "clock", title: "Scheduling", text: "Appointments, follow-ups and each doctor's day on one shared calendar." },
          { icon: "users", title: "Patient records", text: "Complete visit history, prescriptions and reports in a single profile." },
          { icon: "health", title: "Prescriptions", text: "Saved templates and a maintained medicine list for faster consultations." },
          { icon: "chart", title: "Practice insights", text: "Visits, new patients and revenue, tracked day by day and month by month." },
        ]} />
      </Block>

      <Pair n={2} id="patients" label="Patient records" title="Any patient record, in seconds"
        lead="Type a few letters and the full record opens, with every visit, prescription and report, so consultations start informed."
        alt="The Doctor Pro's patient search finding three patients named Meena"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(400)} html={patients} /></div>} />

      <Pair n={1} id="prescriptions" label="Prescriptions" title="Consistent prescriptions, written faster"
        lead="Save a prescription once, reuse it for the next patient with the same condition and adjust it in a click."
        alt="A saved fever prescription with three medicines"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(400)} html={rx} /></div>} />

      <Pair n={2} id="reports" label="Insights" title="A clear view of practice performance"
        lead="Visits, new registrations and revenue, charted for the last two weeks and every month before, ready for planning decisions."
        alt="A chart of patients seen over the last 14 days"
        media={<div className="stage stage--fade-br"><Raw className="at-corner" style={v({ "--ax": "28px", "--ay": "40px" })} html={visits} /></div>} />

      <Pair n={1} id="schedule" label="Scheduling" title="Every appointment and follow-up, coordinated"
        lead="Book visits, plan follow-ups and balance each doctor&rsquo;s day, with the patient&rsquo;s record one click away."
        link={DEMO}
        slug="product-schedule" alt="The Doctor Pro's monthly appointment calendar"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(440)} html={clinicCalendar()} /></div>} />

      <Statement id="outcome" label="Why clinics choose it">
        Less time on administration, <em>more time with patients</em>, and one reliable record of every visit.
      </Statement>

      <Block id="faq" title="Frequently asked questions" lead="What clinics ask before adopting The Doctor Pro."
        aside={<a className="bn-btn bn-btn--ink" href={DEMO.href}>{DEMO.label}</a>}>
        <Faq items={[
          ["Who is The Doctor Pro designed for?", "Independent clinics and multi-doctor practices that want appointments, records, prescriptions and reporting in one system."],
          ["How is it set up for our clinic?", "Our team configures the platform around your workflow during a guided demo and onboarding, and trains your front desk and doctors."],
          ["Who supports the platform?", "The engineers who built The Doctor Pro support it directly, so issues reach the people who can resolve them."],
        ]} />
      </Block>
    </main>
  );
}
