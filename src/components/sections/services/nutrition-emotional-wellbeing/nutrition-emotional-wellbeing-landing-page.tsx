import styles from "./nutrition-page.module.css";
import { NutritionPageMotion } from "./nutrition-page-motion";
import { NutritionHero } from "./nutrition-emotional-wellbeing-hero";
import { NutritionIntro } from "./nutrition-emotional-wellbeing-intro";
import { NutritionEmotionalSupport } from "./nutrition-emotional-wellbeing-emotional";
import { NutritionCovers } from "./nutrition-emotional-wellbeing-covers";
import { NutritionTogether } from "./nutrition-emotional-wellbeing-together";
import { NutritionWhenToSeek } from "./nutrition-emotional-wellbeing-when-to-seek";
import { NutritionApproach } from "./nutrition-emotional-wellbeing-approach";
import { NutritionClinician } from "./nutrition-emotional-wellbeing-clinician";
import { NutritionFirstConsultation } from "./nutrition-emotional-wellbeing-first-consultation";
import { NutritionStages } from "./nutrition-emotional-wellbeing-stages";
import { NutritionFaq } from "./nutrition-emotional-wellbeing-info-sections";
import { NutritionEnquiry, NutritionMobileEnquiryBar } from "./nutrition-emotional-wellbeing-enquiry";

/**
 * Nutrition & Emotional Well-being — dedicated 12-section landing page for
 * `/services/nutrition-emotional-wellbeing`.
 */
export function NutritionLandingPage() {
  return (
    <div className={styles.page} data-nutrition-page>
      <NutritionPageMotion />
      <noscript>
        <style>{`.nutrition-reveal{opacity:1 !important;transform:none !important}`}</style>
      </noscript>

      {/* Section 01 — Hero */}
      <NutritionHero />

      {/* Section 02 — Understanding Your Well-being */}
      <NutritionIntro />

      {/* Section 03 — Mental & Emotional Well-being During Pregnancy */}
      <NutritionEmotionalSupport />

      {/* Section 04 — Nutrition During Pregnancy */}
      <NutritionCovers />

      {/* Section 05 — Two Parts of Your Well-being */}
      <NutritionTogether />

      {/* Section 06 — When to Seek More Support */}
      <NutritionWhenToSeek />

      {/* Section 07 — The Birthwave Approach */}
      <NutritionApproach />

      {/* Section 08 — Meet the People Behind Your Care */}
      <NutritionClinician />

      {/* Section 09 — What to Expect From a Consultation */}
      <NutritionFirstConsultation />

      {/* Section 10 — Support Beyond One Appointment */}
      <NutritionStages />

      {/* Section 11 — Frequently Asked Questions */}
      <NutritionFaq />

      {/* Section 12 — Final CTA */}
      <NutritionEnquiry />
      <NutritionMobileEnquiryBar />
    </div>
  );
}
