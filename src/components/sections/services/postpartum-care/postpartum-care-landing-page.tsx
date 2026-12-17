import styles from "./postpartum-page.module.css";
import { ServicePageMotion } from "../service-page-motion";
import { ServiceVideosSection } from "../shared/service-videos-section";
import { PostpartumHero } from "./postpartum-care-hero";
import { PostpartumIntro } from "./postpartum-care-intro";
import { PostpartumCovers } from "./postpartum-care-covers";
import { PostpartumRecovery } from "./postpartum-care-recovery";
import { PostpartumPelvicRehab } from "./postpartum-care-pelvic";
import { PostpartumBreastfeeding } from "./postpartum-care-breastfeeding";
import { PostpartumEmotional } from "./postpartum-care-emotional";
import { PostpartumSafety } from "./postpartum-care-safety";
import { PostpartumTimeline } from "./postpartum-care-timeline";
import { PostpartumFirstConsultation } from "./postpartum-care-first-consultation";
import { PostpartumClinician } from "./postpartum-care-clinician";
import { PostpartumFaq } from "./postpartum-care-info-sections";
import { PostpartumEnquiry, PostpartumMobileEnquiryBar } from "./postpartum-care-enquiry";

/**
 * Postpartum Recovery & Care — dedicated 13-section landing page for `/services/postpartum-care`.
 */
export function PostpartumLandingPage() {
  return (
    <div className={styles.page} data-service-motion="postpartum-care">
      <ServicePageMotion page="postpartum-care" hero="postpartum-hero" />
      <noscript>
        <style>{`.postpartum-reveal{opacity:1 !important;transform:none !important}`}</style>
      </noscript>

      {/* Section 01 — Hero */}
      <PostpartumHero />

      {/* Section 02 — Understanding Postpartum Recovery */}
      <PostpartumIntro />

      {/* Section 03 — What Postpartum Care May Include */}
      <PostpartumCovers />

      {/* Section 04 — Vaginal & Caesarean Birth Recovery */}
      <PostpartumRecovery />

      {/* Section 05 — Pelvic Floor & Physical Rehabilitation */}
      <PostpartumPelvicRehab />

      {/* Section 06 — Breastfeeding & Early Parenting Support */}
      <PostpartumBreastfeeding />

      {/* Section 07 — Emotional Well-being After Childbirth */}
      <PostpartumEmotional />

      {/* Section 08 — Knowing When to Seek Medical Help */}
      <PostpartumSafety />

      {/* Section 09 — Recovery Through the Postpartum Period */}
      <PostpartumTimeline />

      {/* Section 10 — Your First Postnatal Consultation */}
      <PostpartumFirstConsultation />

      {/* Section 11 — The People Behind Your Care */}
      <PostpartumClinician />

      {/* Section 12 — Frequently Asked Questions */}
      <ServiceVideosSection slug="postpartum-care" />
      <PostpartumFaq />

      {/* Section 13 — Final Consultation CTA */}
      <PostpartumEnquiry />
      <PostpartumMobileEnquiryBar />
    </div>
  );
}
