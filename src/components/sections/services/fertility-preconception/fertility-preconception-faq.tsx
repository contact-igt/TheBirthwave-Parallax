import { fertilityFaq } from "@/content/pages/fertility-preconception";
import { ServiceFaqSection } from "../shared/service-faq-section";

export function FertilityFaq() {
  return <ServiceFaqSection id="fertility-faq" eyebrow={fertilityFaq.eyebrow} heading={fertilityFaq.heading} items={fertilityFaq.items} media={{ src: "/images/clinic/consultation2.webp", alt: "A patient speaking with a clinician during a clinic consultation.", objectPosition: "50% 58%" }} />;
}
