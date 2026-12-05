export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

/* the one main action, word for word everywhere it appears (nav, heroes, the close) */
export const MAIN_ACTION = "Book a free consultation";
export const MAIN_HREF = "/contact#enquiry";
