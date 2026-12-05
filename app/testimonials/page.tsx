import { permanentRedirect } from "next/navigation";

/* The old quotes could not be confirmed as real, so the page is gone; its links land on the
   client logos on /about instead. */
export default function TestimonialsPage() {
  permanentRedirect("/about#clients");
}
