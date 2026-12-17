import { lactationFaq, lactationImagery } from "@/content/pages/lactation";
import { ServiceFaqSection } from "../shared/service-faq-section";

/**
 * Section 12 — Frequently Asked Questions ("Good to Know").
 */
export function LactationFaq() {
  return (
    <ServiceFaqSection
      id="lactation-faq"
      eyebrow={lactationFaq.eyebrow}
      heading={lactationFaq.heading}
      items={lactationFaq.items}
      media={{ ...lactationImagery.faq, unoptimized: true }}
    />
  );
}
