import { permanentRedirect } from "next/navigation";

/* The maintenance placeholder is no longer used; old links go to the home page. */
export default function UnderMaintenancePage() {
  permanentRedirect("/");
}
