import styles from "./gynaecology-page.module.css";
import { GynaecologyPageMotion } from "./gynaecology-page-motion";
import { ServiceVideosSection } from "../shared/service-videos-section";
import { GynaecologyHero } from "./gynaecology-hero";
import { GynaecologyWho } from "./gynaecology-who";
import { GynaecologyCovers } from "./gynaecology-covers";
import { GynaecologyHormonalHealth } from "./gynaecology-hormonal-health";
import { GynaecologyConditions } from "./gynaecology-conditions";
import { GynaecologyApproach } from "./gynaecology-approach";
import { GynaecologyFirstConsultation } from "./gynaecology-first-consultation";
import { GynaecologyClinician } from "./gynaecology-clinician";
import { GynaecologyConnectedWellness } from "./gynaecology-connected-wellness";
import { GynaecologyFaq, GynaecologyPractical } from "./gynaecology-info-sections";
import { GynaecologyEnquiry, GynaecologyMobileEnquiryBar } from "./gynaecology-enquiry";

/**
 * Gynaecology & Women's Wellness — dedicated 12-section landing page for `/services/gynaecology`.
 */
export function GynaecologyLandingPage() {
  return (
    <div className={styles.page} data-gynaecology-page>
      <GynaecologyPageMotion />
      <noscript>
        <style>{`.gynaecology-reveal{opacity:1 !important;transform:none !important}`}</style>
      </noscript>

      {/* Section 01 — Hero */}
      <GynaecologyHero />

      {/* Section 02 — Understanding Your Health */}
      <GynaecologyWho />

      {/* Section 03 — Our Areas of Care */}
      <GynaecologyCovers />

      {/* Section 04 — Focus on Hormonal Health */}
      <GynaecologyHormonalHealth />

      {/* Section 05 — Gynaecological Conditions & Procedures */}
      <GynaecologyConditions />

      {/* Section 06 — The Birthwave Approach */}
      <GynaecologyApproach />

      {/* Section 07 — Your First Consultation */}
      <GynaecologyFirstConsultation />

      {/* Section 08 — The People Behind Your Care */}
      <GynaecologyClinician />

      {/* Section 09 — Connected Women's Wellness */}
      <GynaecologyConnectedWellness />

      {/* Section 10 — Before Your Visit */}
      <GynaecologyPractical />

      {/* Section 11 — Frequently Asked Questions */}
      <ServiceVideosSection slug="gynaecology" />
      <GynaecologyFaq />

      {/* Section 12 — Final Consultation CTA */}
      <GynaecologyEnquiry />
      <GynaecologyMobileEnquiryBar />
    </div>
  );
}
