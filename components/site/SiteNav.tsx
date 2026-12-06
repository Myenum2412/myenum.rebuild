"use client";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { MAIN_HREF } from "./Arrow";

const LINKS: [string, string][] = [
  ["Services", "/services"],
  ["MyClinic", "/product"],
  ["Freshworks", "/partnership"],
  ["Company", "/about"],
  ["Blog", "/blog"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
];

/* one cream pill: the logo, the page links in the middle, the main action on the right.
   Under 960px the links fold into a <details> sheet, so the menu works without script. */
export function SiteNav() {
  const path = usePathname();
  const cur = (href: string) => (path === href ? ("page" as const) : undefined);
  return (
    <header className="bn-nav">
      <a className="bn-skip" href="#top">Skip to content</a>
      <Logo />
      <nav className="bn-links" aria-label="Main">
        {LINKS.map(([label, href]) => <a key={href} href={href} aria-current={cur(href)}>{label}</a>)}
      </nav>
      <a className="bn-btn bn-btn--ink" href={MAIN_HREF}>Talk to an expert</a>
      <details className="bn-menu">
        <summary aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </summary>
        <nav className="bn-menu__sheet" aria-label="Main, mobile">
          {LINKS.map(([label, href]) => <a key={href} href={href} aria-current={cur(href)}>{label}</a>)}
          <a className="bn-btn bn-btn--acc" href={MAIN_HREF}>Talk to an expert</a>
        </nav>
      </details>
    </header>
  );
}
