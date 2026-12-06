"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/* GSAP motion, mounted once in the root layout so every page gets it. Three layers:
   1. Reveal: each section of <main> after the first (the hero keeps the kit's own entrance,
      motion.js) and each tile of the close rises 24px and fades in once as it enters; the tiles
      inside a section follow in a short stagger.
   2. Headlines: every h2 below the fold rises word by word out of a mask, once. SplitText puts
      an aria-label on the heading, so a screen reader still hears one sentence. The hero h1 is
      the kit's.
   3. Parallax: the UI panel inside each visual tile (and a photograph, where a tile holds one)
      drifts up against its frame while the tile crosses the viewport, scrubbed to the scroll.
   Nothing is hidden before this runs, so the page reads as written without JS. Anything already
   on screen at load is left as it is. Under prefers-reduced-motion or <html data-motion="off">
   nothing moves at all. */
const SECTIONS = ".bn-main > section:not(:first-child), .bn-close-wrap > *";
const CHILDREN = ":scope > .bn-card, :scope > * > .bn-card, :scope > .bn-step, :scope > * > .bn-step";
const HEADLINES = ".bn-main h2, .bn-close-wrap h2";
const PANELS = ".bn-visual > .stage > *";
const PHOTOS = ".bn-visual--photo img";

const onScreen = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.9;

export function GsapReveal() {
  useEffect(() => {
    if (document.documentElement.dataset.motion === "off") return;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const splits: SplitText[] = [];
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* 1. section reveal */
      gsap.utils.toArray<HTMLElement>(SECTIONS).forEach((section) => {
        if (onScreen(section)) return;
        const kids = Array.from(section.querySelectorAll<HTMLElement>(CHILDREN));
        gsap.from(kids.length > 1 ? kids : [section], {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: section, start: "top 88%", once: true },
        });
      });

      /* 2. headline words */
      gsap.utils.toArray<HTMLElement>(HEADLINES).forEach((h) => {
        if (onScreen(h)) return;
        const split = SplitText.create(h, {
          type: "words",
          mask: "words",
          autoSplit: true, // re-split when fonts load or the width changes, so lines stay balanced
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 110,
              duration: 0.8,
              ease: "power4.out",
              stagger: 0.045,
              scrollTrigger: { trigger: h, start: "top 90%", once: true },
            }),
        });
        splits.push(split);
      });

      /* 3. parallax: clamp() keeps a tile that is on screen at load at rest at the top of the page */
      gsap.utils.toArray<HTMLElement>(PANELS).forEach((panel) => {
        gsap.to(panel, {
          y: -48,
          ease: "none",
          scrollTrigger: { trigger: panel.closest(".bn-visual"), start: "clamp(top bottom)", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.utils.toArray<HTMLElement>(PHOTOS).forEach((img) => {
        gsap.set(img, { transition: "none", scale: 1.12 }); // the CSS hover transition would lag the scrub
        gsap.fromTo(img, { yPercent: -4 }, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: img.parentElement, start: "clamp(top bottom)", end: "bottom top", scrub: 0.6 },
        });
      });
    });

    /* fonts and images change the page height after load; re-measure the trigger points */
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
      splits.forEach((s) => s.revert());
    };
  }, []);
  return null;
}
