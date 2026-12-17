import styles from "./lactation-page.module.css";
import { ServicePageMotion } from "../service-page-motion";
import { ServiceVideosSection } from "../shared/service-videos-section";
import { LactationHero } from "./lactation-hero";
import { LactationIntro } from "./lactation-intro";
import { LactationCovers } from "./lactation-covers";
import { LactationLatching } from "./lactation-latching";
import { LactationSupply } from "./lactation-supply";
import { LactationBirthExperiences } from "./lactation-birth-experiences";
import { LactationPumping } from "./lactation-pumping";
import { LactationTimeline } from "./lactation-timeline";
import { LactationFirstConsultation } from "./lactation-first-consultation";
import { LactationClinician } from "./lactation-clinician";
import { LactationSafety } from "./lactation-safety";
import { LactationFaq } from "./lactation-info-sections";
import { LactationEnquiry, LactationMobileEnquiryBar } from "./lactation-enquiry";

/**
 * Lactation & Breastfeeding Support — dedicated 13-section landing page for `/services/lactation`.
 */
export function LactationLandingPage() {
  return (
    <div className={styles.page} data-service-motion="lactation">
      <ServicePageMotion page="lactation" hero="lactation-hero" />
      <noscript>
        <style>{`.lactation-reveal{opacity:1 !important;transform:none !important}`}</style>
      </noscript>

      {/* Section 01 — Hero */}
      <LactationHero />

      {/* Section 02 — Understanding Breastfeeding */}
      <LactationIntro />

      {/* Section 03 — Areas of Lactation & Breastfeeding Support */}
      <LactationCovers />

      {/* Section 04 — Latching & Comfortable Feeding */}
      <LactationLatching />

      {/* Section 05 — Understanding Breast Milk Supply */}
      <LactationSupply />

      {/* Section 06 — Breastfeeding After Different Birth Experiences */}
      <LactationBirthExperiences />

      {/* Section 07 — Expressing, Pumping & Returning to Work */}
      <LactationPumping />

      {/* Section 08 — Before & After Your Baby Arrives */}
      <LactationTimeline />

      {/* Section 09 — Your Lactation Consultation */}
      <LactationFirstConsultation />

      {/* Section 10 — Meet Your Lactation Care Professional */}
      <LactationClinician />

      {/* Section 11 — When to Seek Medical Attention */}
      <LactationSafety />

      {/* Section 12 — Frequently Asked Questions */}
      <ServiceVideosSection slug="lactation" />
      <LactationFaq />

      {/* Section 13 — Final Consultation CTA */}
      <LactationEnquiry />
      <LactationMobileEnquiryBar />
    </div>
  );
}
