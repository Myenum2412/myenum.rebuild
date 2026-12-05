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
  // a labelled group, not role="img": animated visuals hold a pause button keyboard users must reach
  return <div className={cls} data-visual role="group" aria-label={alt}>{children}</div>;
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
export function HeroPair({ kicker, h1, lead, primary, secondary, slug, alt, media, live, flow, facts, trust }: {
  kicker?: string; h1: ReactNode; lead: string; primary: Btn; secondary?: Btn;
  slug?: string; alt: string; media?: ReactNode; live?: boolean; flow?: boolean;
  facts?: [big: string, small: string][];
  trust?: string[];        // short proof points under the buttons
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
          {trust && <p className="bn-trust">{trust.map((t) => <span key={t}>{t}</span>)}</p>}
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

/* line icons for capability cards */
const ICONS: Record<string, string> = {
  code: "M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16",
  phone: "M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5ZM11 18.5h2",
  cart: "M3 4h2.5l2.2 10.5h10.8L21 7H6.4M9.5 19.5a1 1 0 1 0 0 .01M17.5 19.5a1 1 0 1 0 0 .01",
  layers: "m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5",
  chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1v-4ZM20 14h-3v5h2a1 1 0 0 0 1-1v-4ZM17 19c0 1.5-2 2.5-5 2.5",
  shield: "M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3ZM8.8 12l2.2 2.2 4.4-4.6",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.6-3.3 3.2-5.5 6.5-5.5s5.9 2.2 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c1.9.7 3.2 2.6 3.5 5.2",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 12h.01",
  cloud: "M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.6 4.5 4.5 0 0 0 7 18.5Z",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
  health: "M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10ZM9 12h2l1-2 1.5 4 1-2H17",
  factory: "M3 20V10l5 3V10l5 3V6l8 4v10H3ZM7 17h2M12 17h2M17 17h1",
  book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5",
  store: "M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5 12v8h14v-8M10 20v-5h4v5",
  building: "M5 21V4.5A1.5 1.5 0 0 1 6.5 3h7A1.5 1.5 0 0 1 15 4.5V21M15 9h3.5A1.5 1.5 0 0 1 20 10.5V21M3 21h18M8.5 7h3M8.5 11h3M8.5 15h3",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z",
  check: "M5 12.5 10 17.5 19 7",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2.1-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2.1 1.2l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2.1 1.2L10 21h4l.5-2.6a7 7 0 0 0 2.1-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2Z",
};
export function Icon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[name] ?? ICONS.spark} /></svg>;
}

export type CardItem = { icon?: string; logo?: string; title: string; text: string; points?: string[]; href?: string; go?: string };

/* capability cards: an icon chip, a title, a line, optional points and a link */
export function Cards({ items, cols = 3 }: { items: CardItem[]; cols?: 2 | 3 | 4 }) {
  const cls = cols === 3 ? "bn-cards" : `bn-cards bn-cards--${cols}`;
  return (
    <ul className={cls}>
      {items.map((c) => {
        const inner = (
          <>
            {(c.icon || c.logo) && (
              <span className="bn-cardx__ico">
                {c.logo ? <img src={`/assets/icons/${c.logo}.svg`} alt="" width={26} height={26} /> : <Icon name={c.icon!} />}
              </span>
            )}
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            {c.points && <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            {c.href && <span className="bn-cardx__go">{c.go ?? "Learn more"}</span>}
          </>
        );
        return <li key={c.title}>{c.href ? <a className="bn-cardx" href={c.href}>{inner}</a> : <div className="bn-cardx">{inner}</div>}</li>;
      })}
    </ul>
  );
}

/* the figures band */
export function Stats({ items }: { items: [big: ReactNode, small: string][] }) {
  return (
    <ul className="bn-stats">
      {items.map(([b, s]) => <li key={s}><b>{b}</b><span>{s}</span></li>)}
    </ul>
  );
}

/* one large sentence on its own tile */
export function Statement({ id, label, dark = true, children, by }: { id: string; label?: string; dark?: boolean; children: ReactNode; by?: string }) {
  return (
    <section className={`bn-card bn-statement${dark ? " is-dark" : ""}`} id={id} aria-label={label ?? "Our view"}>
      {label && <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />{label}</span>}
      <blockquote>{children}</blockquote>
      {by && <footer><img src="/logo-96.webp" alt="" width={44} height={44} loading="lazy" />{by}</footer>}
    </section>
  );
}
