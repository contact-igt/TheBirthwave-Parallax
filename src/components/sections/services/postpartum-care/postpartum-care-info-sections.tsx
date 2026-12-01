import { postpartumFaq, postpartumImagery } from "@/content/pages/postpartum-care";
import { ServiceFaqSection } from "../shared/service-faq-section";

/**
 * Section 12 — Frequently Asked Questions ("Good to Know").
 */
export function PostpartumFaq() {
  return (
    <ServiceFaqSection
      id="postpartum-faq"
      eyebrow={postpartumFaq.eyebrow}
      heading={postpartumFaq.heading}
      items={postpartumFaq.items}
      media={postpartumImagery.hero}
    />
  );
}
