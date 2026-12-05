"use client";

import { useState } from "react";
import { Arrow } from "./Arrow";

/* The newsletter band, adapted from 7ovr's "newsletter-2" block (horizontal band: label and copy
   on the left, inline email form on the right) to the site's own tokens and to the Resend route at
   /api/newsletter. Rendered inside Closing, so it appears on every page. */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setStatus("Sending…");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, consent, source: "newsletter_block" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      setStatus("You’re subscribed. Look out for the next dispatch.");
      setEmail("");
      setConsent(false);
    } catch {
      setState("error");
      setStatus("Not sent. Try again, or email developer@myenum.in.");
    }
  }

  return (
    <section className="bn-newsletter" aria-labelledby="newsletter-h">
      <div className="bn-newsletter__copy">
        <p className="bn-newsletter__label">The MyEnum Dispatch</p>
        <h2 id="newsletter-h">Engineering notes that move your work forward</h2>
        <p>Product deep-dives, delivery lessons and practical guides from the MyEnum team, landing in your inbox once a month.</p>
      </div>

      <div className="bn-newsletter__side">
        <form className="bn-newsletter__form" onSubmit={onSubmit}>
          <div className="bn-newsletter__row">
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="work@company.com"
              aria-label="Email address"
              autoComplete="email"
              required
              disabled={state === "sending"}
            />
            <button className="bn-btn bn-btn--ink" type="submit" disabled={state === "sending"} aria-busy={state === "sending"}>
              Subscribe
              <Arrow />
            </button>
          </div>
          <label className="bn-newsletter__consent" htmlFor="newsletter-consent">
            <input
              id="newsletter-consent"
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              required
              disabled={state === "sending"}
            />
            <span>I agree to receive the MyEnum Dispatch. I can unsubscribe at any time.</span>
          </label>
        </form>
        <p className="bn-newsletter__note">
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="2.5" y="7" width="11" height="7.5" rx="2" />
            <path d="M5 7V5a3 3 0 0 1 6 0v2" />
          </svg>
          Your data stays private. Unsubscribe any time, no questions asked.
        </p>
        <p className="bn-newsletter__status" role="status" aria-live="polite">{status}</p>
      </div>
    </section>
  );
}
