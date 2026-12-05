import { HeroPair, Pair, List } from "./Pair";
import { Raw, v } from "./Raw";
import { MAIN_ACTION, MAIN_HREF } from "./Arrow";
import { appWindow, regionRing } from "@/lib/fragments";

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
  note: { title: string; chip: string; lines: [string, string][] };
};

/* hero · 1 #work what we build there, beside the cities · 2 #why the time-zone note */
export function RegionPage({ r, slug }: { r: Region; slug?: string }) {
  const tones = [1, 3, 4, 2, 5, 1];
  return (
    <main id="top" className="bn-main">
      <HeroPair
        kicker={`Serving ${r.name}`}
        h1={r.h1}
        lead={r.lead}
        primary={{ label: MAIN_ACTION, href: MAIN_HREF }}
        secondary={{ label: "What we build there", href: "#work" }}
        slug={slug}
        alt={`MyEnum's work across ${r.name}: ${r.cities.map((c) => c[0]).join(", ")}`}
        media={<div className="stage stage--fade-b"><Raw className="at-rise fit" style={v({ "--fit-max": "560px", "--ax": "max(28px, 50% - 280px)", "--ay": "40px" })} html={appWindow({
          crumb: `MyEnum <i>/</i> <b>${r.name}</b>`, open: "Planning", work: "Building", done: "Live", search: "Find a city",
          cols: ["City", "What we build there", "Stage", "Meet"],
          side: [["Cities", String(r.cities.length)], ["Projects"], ["Visits"]],
          rows: r.cities.map(([c, f], i) => [c.slice(0, 2).toUpperCase(), tones[i % tones.length], c, f, i < 2 ? "Building" : "Live", r.mode]),
        })} /></div>}
      />

      <Pair n={1} id="work" title={r.focusH2} label="What we build"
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
