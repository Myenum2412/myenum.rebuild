import { Arrow, MAIN_ACTION, MAIN_HREF } from "./Arrow";
import { Logo } from "./Logo";
import { SOCIAL } from "./social";

function Mark({ name }: { name: keyof typeof SOCIAL }) {
  const m = SOCIAL[name];
  return (
    <svg viewBox={m.vb} fill="currentColor" aria-hidden="true">
      {m.d.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

/* the close: a charcoal call-to-action tile beside a teal contact tile, then the footer tile */
export function Closing() {
  return (
    <footer className="bn-close-wrap" aria-labelledby="close-h">
      <div className="bn-close">
        <div className="bn-card is-dark bn-close__cta">
          <div style={{ display: "grid", gap: 14 }}>
            <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />Free first call</span>
            <h2 id="close-h">Plan your project with our engineers</h2>
            <p className="bn-muted">Monday to Friday, 9:00 to 18:00 IST. We talk in English, Tamil or Hindi.</p>
          </div>
          <div className="bn-btns"><a className="bn-btn bn-btn--acc bn-btn--lg" href={MAIN_HREF}>{MAIN_ACTION}<Arrow /></a></div>
        </div>
        <div className="bn-card is-acc bn-close__contact">
          <h3 style={{ marginBottom: 6 }}>Talk to us</h3>
          <a href="mailto:developer@myenum.in">Email <span>developer@myenum.in</span></a>
          <a href="tel:+919042376479">Phone <span>+91 90423 76479</span></a>
          <a href="https://wa.me/919042376479">WhatsApp <span>Chat now</span></a>
        </div>
      </div>
      <div className="bn-card is-dark bn-foot" style={{ marginTop: "var(--bn-gap)" }}>
        <div className="bn-foot__cols">
          <div>
            <Logo />
            <p className="bn-foot__lede">Software, apps and Freshworks setup, built in Tamil Nadu since 2020.</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              <li><a href="/services">All services</a></li>
              <li><a href="/product">The Doctor Pro</a></li>
              <li><a href="/partnership">Freshworks</a></li>
            </ul>
          </div>
          <div>
            <h3>Locations</h3>
            <ul>
              <li><a href="/uk">United Kingdom</a></li>
              <li><a href="/germany">Germany</a></li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="bn-foot__legal">
          <span>&copy; 2026 MyEnum Agency</span>
          <a href="/privacy">Privacy policy</a>
          <a href="/terms">Terms of service</a>
          <div className="bn-socials">
            <a href="https://www.facebook.com/p/My-enum-61572140267076/" aria-label="MyEnum on Facebook"><Mark name="facebook" /></a>
            <a href="https://www.instagram.com/myenum.in/" aria-label="MyEnum on Instagram"><Mark name="instagram" /></a>
            <a href="https://in.linkedin.com/company/myenum-am" aria-label="MyEnum on LinkedIn"><Mark name="linkedin" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
