"use client";

import { useEffect } from "react";

/* The tasteskill kit's runtime (nav sheet, hover and press, hero entrance, fragments, loops,
   diagrams, moments). Loaded after React has hydrated, so the DOM the kit decorates is never
   re-rendered under it. Pages link to each other with plain <a>, so every page load runs it once. */
const KIT_JS = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/diagrams/mount.js",
];

export function KitScripts() {
  useEffect(() => {
    for (const src of KIT_JS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
