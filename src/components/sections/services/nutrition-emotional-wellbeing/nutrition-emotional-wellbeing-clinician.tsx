import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { getDoctorBySlug } from "@/content/doctors-content";
import { nutritionClinicians, nutritionHero } from "@/content/pages/nutrition-emotional-wellbeing";
import { CareTeamCard } from "../care-team-card";
import { ClinicianSpotlight } from "../shared/clinician-spotlight";
import spotlightStyles from "../shared/clinician-spotlight.module.css";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

export function NutritionClinician() {
  const { eyebrow, heading, intro, note, clinicians, cta } = nutritionClinicians;
  const [lead, ...teamMembers] = clinicians;
  const leadDoctor = getDoctorBySlug(lead.id);

  return (
    <section
      id="nutrition-clinician"
      aria-labelledby="nutrition-clinician-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${spotlightStyles.careTeamBackdrop}`}
    >
      <NutritionReveal className="container-birthwave">
        <ClinicianSpotlight
          headingId="nutrition-clinician-heading"
          eyebrow={eyebrow}
          heading={heading}
          intro={intro}
          note={note}
          primaryButtonClassName={styles.primaryBtn}
          lead={{
            ...lead,
            photo: leadDoctor && { ...leadDoctor.photo, src: "/images/web-ready/founder-clinician-portrait.webp" },
            cta: nutritionHero.primaryCta,
          }}
        />

        <div className="mt-10">
          <div className="flex items-center gap-3">
            <h3 className="font-body text-[clamp(1rem,4.5vw,1.25rem)]! leading-tight! font-semibold tracking-[var(--tracking-wider)] text-balance text-terracotta-deep uppercase">
              Your nutrition and emotional well-being team
            </h3>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border)]" />
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {teamMembers.map((clinician, index) => {
              const photo = getDoctorBySlug(clinician.id)?.photo;
              const portrait = clinician.id === "sherene" && photo
                ? { ...photo, src: "/images/doctors/sherene-nutrition-portrait.webp" }
                : photo;

              return (
                <CareTeamCard
                  key={clinician.id}
                  doctor={{ ...clinician, photo: portrait }}
                  index={index + 1}
                  objectPosition={clinician.id === "deepa" ? "50% 22%" : undefined}
                  largePortrait
                />
              );
            })}
          </div>

          <Link href={cta.href} className={`mt-5 ${styles.secondaryBtn}`}>
            <span>{cta.label}</span>
            <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
          </Link>
        </div>
      </NutritionReveal>
    </section>
  );
}
