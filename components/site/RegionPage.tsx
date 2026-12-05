import { HeroPair, Pair, List } from "./Pair";
import { Raw, v } from "./Raw";
import { MAIN_ACTION, MAIN_HREF } from "./Arrow";
import { regionRing } from "@/lib/fragments";
import { timezonePanel } from "@/lib/dashboards";

export type Region = {
  name: string;
  h1: string;
  lead: string;
  cities: [city: string, focus: string][];
  focusH2: string;
  work: [name: string, line: string][];
  statementLabel: string;
  statement: [before: string, strong: string, after: string];
  hub: string;             // the diagram's centre: where the work is run from
  mode: string;            // how we meet there: "On site" or "Video"
  tz: { city: string; ahead: number }; // the client city whose working day the hero compares, and the hours India is ahead of it
  note: { title: string; chip: string; lines: [string, string][] };
};

/* hero · 1 #work what we build there, beside the cities · 2 #why the time-zone note */
export function RegionPage({ r, slug }: { r: Region; slug?: string }) {
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker={`MyEnum in ${r.name}`}
        h1={r.h1}
        lead={r.lead}
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "Sectors we serve", href: "#work" }}
        slug={slug}
        alt={`The working day in ${r.tz.city} beside MyEnum's team in India, with the hours they share`}
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={v({ "--fit-max": "560px", "--ax": "max(28px, 50% - 280px)", "--ay": "40px" })} html={timezonePanel({ market: r.name, city: r.tz.city, ahead: r.tz.ahead, cities: r.cities.map((c) => c[0]), mode: r.mode })} /></div>}
      />

      <Pair n={1} id="work" title={r.focusH2} label="Sectors"
        alt={`${r.hub} serving ${r.cities.map((c) => c[0]).join(", ")}`}
        media={<div className="dg" data-diagram={regionRing(r.hub, r.cities.map((c) => c[0]))} />}>
        <List items={r.work.map(([name, text]) => ({ name, text }))} />
      </Pair>

      <Pair n={2} id="why" title={r.statementLabel} flow
        lead={<>{r.statement[0]}<strong>{r.statement[1]}</strong>{r.statement[2]}</>}
        alt={`${r.note.title}: ${r.note.lines.map((l) => l.join(" ")).join(", ")}`}
        media={<div className="bn-note"><h3 style={{ marginBottom: 12 }}>{r.note.title}</h3><List items={r.note.lines.map(([a, b]) => ({ name: a, text: b }))} /></div>}
        link={{ label: MAIN_ACTION, href: MAIN_HREF }} />
    </main>
  );
}
