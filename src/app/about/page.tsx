import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { AboutCinematicCanvas } from "@/components/sections/about/about-cinematic-canvas";
import { AboutFounderStory } from "@/components/sections/about/about-founder-story";
import { AwardsSection } from "@/components/sections/awards/awards-section";
import { AboutInsideClinic } from "@/components/sections/about/about-inside-clinic";
import { AboutHowWeCare } from "@/components/sections/about/about-how-we-care";
import { AboutTeamPreview } from "@/components/sections/about/about-team-preview";
import { AboutMediaAppearances } from "@/components/sections/about/about-media-appearances";
import { AboutFirstVisit } from "@/components/sections/about/about-first-visit";
import { AboutClinicStrip } from "@/components/sections/about/about-clinic-strip";
import { AboutAppointmentCta } from "@/components/sections/about/about-appointment-cta";

import styles from "./about-backgrounds.module.css";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import {
  awardVideosStructuredData,
  breadcrumbStructuredData,
  webPageStructuredData,
} from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(
  "About The Birthwave | Women's Health Clinic Chennai",
  "Why The Birthwave exists: one continuous journey of care across fertility, pregnancy, birth, recovery and newborn care.",
  "/about",
);

/**
 * About — Complete Page Flow
 *
 * 1. Existing four-scene animated hero (AboutCinematicCanvas)
 * 2. Existing founder section, refined (AboutFounderStory)
 * 3. Inside The BirthWave clinic space (AboutInsideClinic)
 * 4. What connected care looks like (AboutHowWeCare)
 * 5. People behind the care (AboutTeamPreview)
 * 6. Video interviews and appearances (AboutMediaAppearances)
 * 7. Your first visit (AboutFirstVisit)
 * 8. Compact clinic location strip (AboutClinicStrip)
 * 9. Final consultation CTA (AboutAppointmentCta)
 */
export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd
        data={webPageStructuredData({
          type: "AboutPage",
          name: "About The Birthwave",
          description:
            "Why The Birthwave exists: one continuous journey of care across fertility, pregnancy, birth, recovery and newborn care.",
          path: "/about",
        })}
      />
      <JsonLd
        data={breadcrumbStructuredData([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      {awardVideosStructuredData().map((video) => (
        <JsonLd key={video.contentUrl} data={video} />
      ))}
      <div className={styles.page}>
      <AboutCinematicCanvas />
      <AboutFounderStory />
      <AwardsSection />
      <AboutInsideClinic />
      <AboutHowWeCare />
      <AboutTeamPreview />
      <AboutMediaAppearances />
      <AboutFirstVisit />
      <AboutClinicStrip />
      <AboutAppointmentCta />
      </div>
    </PageShell>
  );
}
