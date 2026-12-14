import type { CSSProperties } from "react";
import { ServicePageMotion } from "../service-page-motion";
import { ServiceVideosSection } from "../shared/service-videos-section";
import { NewbornHero } from "./newborn-pediatric-care-hero";
import { NewbornIntro } from "./newborn-pediatric-care-intro";
import { NewbornCovers } from "./newborn-pediatric-care-covers";
import { NewbornHealthChecks } from "./newborn-pediatric-care-health-checks";
import { NewbornFeeding } from "./newborn-pediatric-care-feeding";
import { NewbornGrowth } from "./newborn-pediatric-care-growth";
import { NewbornVaccination } from "./newborn-pediatric-care-vaccination";
import { ChildhoodHealthConcerns } from "./newborn-pediatric-care-health-concerns";
import { NewbornEverydayCare } from "./newborn-pediatric-care-everyday";
import { NewbornFirstConsultation } from "./newborn-pediatric-care-first-consultation";
import { NewbornClinician } from "./newborn-pediatric-care-clinician";
import { NewbornUrgentCare } from "./newborn-pediatric-care-urgent-care";
import { NewbornFaq } from "./newborn-pediatric-care-info-sections";
import { NewbornEnquiry, NewbornMobileEnquiryBar } from "./newborn-pediatric-care-enquiry";

/**
 * Newborn & Pediatric Care — dedicated landing page, following the exact
 * same additive pattern the other ten dedicated landing pages establish:
 * rendered for exactly one slug (`newborn-pediatric-care`) by
 * `app/services/[slug]/page.tsx`, which still generates all 11 service
 * routes and still reads the same shared `services-content.ts` record for
 * this slug's metadata — only this one route's own body swaps; every other
 * route (all ten other dedicated landing pages included) still renders
 * exactly as it did before this page existed. This is the last of the 11
 * confirmed services to receive its own dedicated landing page.
 *
 * `--newborn-sky-wash`: this page's own page-scoped
 * wash tokens, built from BirthWave's existing confirmed brand hues
 * (`--color-sky`, `--color-terracotta`) — the identical "local custom
 * properties on this page's own wrapper, not a new global token" approach
 * every other dedicated landing page already establishes.
 *
 * The `<noscript>` block is this page's own no-JS safety net for
 * `NewbornReveal` (see that component's own comment) — every reveal
 * instance ships `opacity-0` in the server-rendered HTML and only ever
 * becomes visible via a client-side `IntersectionObserver` effect, so
 * without JS every section below the hero would stay permanently
 * invisible. This forces them back to their settled, visible state.
 */
export function NewbornLandingPage() {
  return (
    <div
      data-service-motion="newborn-pediatric-care"
      style={
        {
          "--newborn-sky-wash": "color-mix(in srgb, var(--color-sky) 12%, var(--color-paper))",
        } as CSSProperties
      }
    >
      <ServicePageMotion page="newborn-pediatric-care" hero="newborn-hero" />
      <noscript>
        <style>{`.newborn-reveal{opacity:1 !important;transform:none !important}`}</style>
      </noscript>

      <NewbornHero />
      <NewbornIntro />
      <NewbornCovers />
      <NewbornHealthChecks />
      <NewbornFeeding />
      <NewbornGrowth />
      <NewbornVaccination />
      <ChildhoodHealthConcerns />
      <NewbornEverydayCare />
      <NewbornFirstConsultation />
      <NewbornClinician />
      <NewbornUrgentCare />
      <ServiceVideosSection slug="newborn-pediatric-care" />
      <NewbornFaq />
      <NewbornEnquiry />
      <NewbornMobileEnquiryBar />
    </div>
  );
}
