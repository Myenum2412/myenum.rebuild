import type { Metadata } from "next";
import { HeroPair, Pair, Block, Steps } from "@/components/site/Pair";
import { Raw, v } from "@/components/site/Raw";
import { clinicWindow, clinicCalendar, storeStat } from "@/lib/fragments";

export const metadata: Metadata = {
  title: "The Doctor Pro - Best Clinic Management Software in India",
  description: "The Doctor Pro helps clinics manage patients, appointments, prescriptions, and reports efficiently. All-in-one clinic management software trusted across India.",
  keywords: ["Doctor Pro", "clinic management software", "EMR software", "hospital management system", "doctor appointment system", "patient management software", "healthcare software India"],
};

/* hero + facts · #features · #patients · #prescriptions · #reports · #schedule */

const fit = (w: number) => v({ "--fit-max": `${w}px`, "--ax": `max(28px, 50% - ${w / 2}px)`, "--ay": "40px" });

const DEMO = { label: "Book a demo", href: "/contact#enquiry" };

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
        kicker="The Doctor Pro, made by MyEnum"
        h1="Clinic software for Indian doctors"
        lead="The Doctor Pro keeps patients, appointments, prescriptions and reports in one place, so the front desk and the doctor work from the same day."
        primary={DEMO}
        secondary={{ label: "See the features", href: "#features" }}
        slug="product-hero" alt="The Doctor Pro's list of today's appointments"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(560)} data-ui-loop html={clinicWindow()} /></div>}
        facts={[
          ["One window", "Front desk and doctor share the same day"],
          ["Built in-house", "You talk to the developers who wrote it"],
          ["Free demo", "We set it up with your clinic's own data"],
        ]}
      />

      <Block id="features" label="Features" title="What The Doctor Pro does">
        <Steps items={[
          { title: "Patients", text: "Add, edit and look up patient details and their full visit history." },
          { title: "Prescriptions", text: "Reuse saved prescriptions and keep your medicine list current." },
          { title: "Reports", text: "Dashboards on visits, patients and income, day by day." },
        ]} />
      </Block>

      <Pair n={2} id="patients" title="Finds any patient in seconds"
        lead="Type a few letters and the record opens, with every visit, prescription and report."
        alt="The Doctor Pro's patient search finding three patients named Meena"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(400)} html={patients} /></div>} />

      <Pair n={1} id="prescriptions" title="Saves your usual prescriptions"
        lead="Save a prescription once, reuse it for the next patient with the same complaint, and edit it in a click."
        alt="A saved fever prescription with three medicines"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(400)} html={rx} /></div>} />

      <Pair n={2} id="reports" title="Shows how the clinic is doing"
        lead="Visits, new patients and income, charted for the last two weeks and every month before."
        alt="A chart of patients seen over the last 14 days"
        media={<div className="stage stage--fade-br"><Raw className="at-corner" style={v({ "--ax": "28px", "--ay": "40px" })} html={visits} /></div>} />

      <Pair n={1} id="schedule" title="Appointments and follow-ups on one calendar"
        lead="Book visits, plan follow-ups and see each doctor&rsquo;s day, with the patient&rsquo;s record one click away."
        link={DEMO}
        slug="product-schedule" alt="The Doctor Pro's monthly appointment calendar"
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={fit(440)} html={clinicCalendar()} /></div>} />
    </main>
  );
}
