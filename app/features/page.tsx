import { permanentRedirect } from "next/navigation";

/* The old features page held placeholder copy ("Libero sapiente aliquam..."). Everything it
   pointed at lives on /services now. */
export default function FeaturesPage() {
  permanentRedirect("/services");
}
