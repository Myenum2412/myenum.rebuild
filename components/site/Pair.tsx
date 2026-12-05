import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { Arrow } from "./Arrow";

/* Bento blocks: every section is one rounded tile on the dark page. Odd tiles are cream, even
   tiles charcoal, so the page alternates. A tile holds its heading row, then the words beside one
   visual. A visual takes a photograph from public/images/<slug>.(webp|jpg|png) when one exists, and
   otherwise shows the live UI fragment of the client's own work. */

type Btn = { label: string; href: string };

export function imageFor(slug?: string) {
  if (!slug) return null;
  for (const ext of ["webp", "jpg", "png"]) {
    const rel = `/images/${slug}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

export function Visual({ slug, alt, children, live, flow }: {
  slug?: string; alt: string; children?: ReactNode; live?: boolean; flow?: boolean;
}) {
  const src = imageFor(slug);
  if (src) {
    return <div className="bn-visual bn-visual--photo"><img src={src} alt={alt} loading="lazy" /></div>;
  }
  const cls = flow ? "bn-visual bn-visual--flow" : "bn-visual";
  // live: the visual holds real links or a form, so it is not one picture to a screen reader
  if (live) return <div className={cls}>{children}</div>;
  return <div className={cls} data-visual role="img" aria-label={alt}>{children}</div>;
}

export function Pair({ n, id, title, lead, slug, alt, media, children, link, live, flow, label }: {
  n: number;               // 1-based position below the hero: odd = cream, even = charcoal
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  slug?: string;
  alt: string;
  media?: ReactNode;
  children?: ReactNode;    // rows, FAQ, logos: the rest of the words
  link?: Btn;
  live?: boolean;          // the visual holds links or a form (no role="img")
  flow?: boolean;          // the visual sizes to its content (a list, a form) instead of a fixed stage
  label?: string;          // the small badge above the heading
}) {
  const dark = n % 2 === 0;
  return (
    <section className={`bn-card${dark ? " is-dark" : ""}`} id={id} aria-labelledby={`${id}-h`}>
      <div className={`bn-split${dark ? " bn-split--flip" : ""}`}>
        <div className="bn-split__text">
          {label && <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />{label}</span>}
          <h2 id={`${id}-h`}>{title}</h2>
          {lead && <p className="bn-muted">{lead}</p>}
          {children}
          {link && <a className="bn-link" href={link.href}>{link.label}</a>}
        </div>
        <Visual slug={slug} alt={alt} live={live} flow={flow}>{media}</Visual>
      </div>
    </section>
  );
}

/* a tile with a heading row and free content under it (cards, logos, FAQ) */
export function Block({ id, title, lead, label, dark, aside, children }: {
  id: string; title: ReactNode; lead?: ReactNode; label?: string; dark?: boolean; aside?: ReactNode; children: ReactNode;
}) {
  return (
    <section className={`bn-card${dark ? " is-dark" : ""}`} id={id} aria-labelledby={`${id}-h`}>
      <div className="bn-head">
        <div className="bn-head__t">
          {label && <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />{label}</span>}
          <h2 id={`${id}-h`}>{title}</h2>
          {lead && <p className="bn-muted">{lead}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

/* the hero: the words on a charcoal tile beside the page's lead visual, three facts under them */
export function HeroPair({ kicker, h1, lead, primary, secondary, slug, alt, media, live, flow, facts }: {
  kicker?: string; h1: ReactNode; lead: string; primary: Btn; secondary?: Btn;
  slug?: string; alt: string; media?: ReactNode; live?: boolean; flow?: boolean;
  facts?: [big: string, small: string][];
}) {
  return (
    <>
      <section className="hero bn-hero" data-enter aria-labelledby="hero-h">
        <div className="bn-hero__copy">
          {kicker && <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />{kicker}</span>}
          <h1 id="hero-h">{h1}</h1>
          <p className="bn-hero__lead">{lead}</p>
          <div className="bn-btns">
            <a className="bn-btn bn-btn--acc bn-btn--lg" href={primary.href}>{primary.label}<Arrow /></a>
            {secondary && <a className="bn-btn bn-btn--line bn-btn--lg" href={secondary.href}>{secondary.label}</a>}
          </div>
        </div>
        <Visual slug={slug} alt={alt} live={live} flow={flow}>{media}</Visual>
      </section>
      {facts && (
        <section className="bn-row" aria-label="Key facts">
          {facts.map(([big, small], i) => (
            <div className={`bn-fact${i === facts.length - 1 ? " is-acc" : ""}`} key={big}>
              <span><b>{big}</b><small>{small}</small></span>
            </div>
          ))}
        </section>
      )}
    </>
  );
}

/* three numbered cards, each a whole link */
export function Steps({ items }: { items: { title: string; text: string; href?: string; go?: string }[] }) {
  return (
    <ol className="bn-steps">
      {items.map((s, i) => {
        const inner = (
          <>
            <span className="bn-step__n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            {s.href && <span className="bn-step__go">{s.go ?? "Read more"} &rarr;</span>}
          </>
        );
        return <li key={s.title}>{s.href ? <a className="bn-step" href={s.href}>{inner}</a> : <div className="bn-step">{inner}</div>}</li>;
      })}
    </ol>
  );
}

/* rows of name and line, with an optional link at the end of each */
export function List({ items }: { items: { name: string; sub?: string; text?: string; end?: ReactNode }[] }) {
  return (
    <ul className="bn-list">
      {items.map((r) => (
        <li key={r.name}>
          <span className="bn-list__name">{r.name}{r.sub && <small>{r.sub}</small>}</span>
          {r.text && <p>{r.text}</p>}
          {r.end && <span className="bn-list__end">{r.end}</span>}
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: [q: string, a: string][] }) {
  return (
    <div className="bn-faq">
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
