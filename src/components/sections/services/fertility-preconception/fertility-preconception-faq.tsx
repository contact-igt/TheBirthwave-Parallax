import { fertilityFaq } from "@/content/pages/fertility-preconception";
import { ServiceFaqSection } from "../shared/service-faq-section";

export function FertilityFaq() {
  return <ServiceFaqSection id="fertility-faq" eyebrow={fertilityFaq.eyebrow} heading={fertilityFaq.heading} items={fertilityFaq.items} media={{ src: "/images/web-ready/fertility2.jpg", alt: "A woman listens during a consultation at The Birthwave.", objectPosition: "50% 38%" }} />;
}
