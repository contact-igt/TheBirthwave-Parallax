import { nutritionFaq } from "@/content/pages/nutrition-emotional-wellbeing";
import { ServiceFaqSection } from "../shared/service-faq-section";

/**
 * Section 11 — Frequently Asked Questions ("Good to Know").
 */
export function NutritionFaq() {
  return (
    <ServiceFaqSection
      id="nutrition-faq"
      eyebrow={nutritionFaq.eyebrow}
      heading={nutritionFaq.heading}
      items={nutritionFaq.items}
      media={nutritionFaq.media}
    />
  );
}
