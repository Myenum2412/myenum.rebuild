import type { ReactNode } from "react";

type Block = [tag: "h2" | "h3" | "p" | "li", text: string];

/* "[[a href=..]]text[[/a]]" in the stored text becomes a link */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[\[a href="([^"]*)"\]\]([\s\S]*?)\[\[\/a\]\]/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(text))) {
    out.push(text.slice(last, m.index));
    out.push(<a key={k++} href={m[1]}>{m[2]}</a>);
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

/* Privacy and Terms: long text in one measure, the words as the client wrote them (lib/legal/*.json) */
export function LegalPage({ title, date, blocks }: { title: string; date: string; blocks: Block[] }) {
  const nodes: ReactNode[] = [];
  let list: ReactNode[] = [];
  const flush = () => { if (list.length) { nodes.push(<ul key={`ul${nodes.length}`}>{list}</ul>); list = []; } };
  blocks.forEach(([tag, text], i) => {
    if (tag === "li") { list.push(<li key={i}>{inline(text)}</li>); return; }
    flush();
    const T = tag;
    nodes.push(<T key={i}>{inline(text)}</T>);
  });
  flush();
  return (
    <main id="top" className="bn-main">
      <section className="hero bn-hero" data-enter aria-labelledby="legal-h" style={{ gridTemplateColumns: "minmax(0, 1fr)" }}>
        <div className="bn-hero__copy" style={{ minHeight: 0 }}>
          <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />Effective {date}</span>
          <h1 id="legal-h">{title}</h1>
        </div>
      </section>
      <article className="bn-card" aria-label={title}>
        <div className="bn-prose">{nodes}</div>
      </article>
    </main>
  );
}
