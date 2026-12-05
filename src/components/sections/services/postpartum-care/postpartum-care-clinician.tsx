import { getDoctorBySlug } from "@/content/doctors-content";
import { postpartumClinicians } from "@/content/pages/postpartum-care";
import { CareTeamCard } from "../care-team-card";
import { ClinicianSpotlight } from "../shared/clinician-spotlight";
import spotlightStyles from "../shared/clinician-spotlight.module.css";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 11 — The People Behind Your Care ("Doctor-Led, Connected Support").
 * Lead obstetrician spotlight card plus the connected postpartum & paediatric team grid.
 */
export function PostpartumClinician() {
  const lead = postpartumClinicians.leadClinician;
  const leadDoctor = getDoctorBySlug(lead.id);

  return (
    <section
      id="postpartum-clinician"
      aria-labelledby="postpartum-clinician-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${spotlightStyles.careTeamBackdrop}`}
    >
      <PostpartumReveal className="container-birthwave">
        <ClinicianSpotlight
          headingId="postpartum-clinician-heading"
          eyebrow={postpartumClinicians.eyebrow}
          heading={postpartumClinicians.heading}
          intro={postpartumClinicians.intro}
          note={postpartumClinicians.note}
          primaryButtonClassName={styles.primaryBtn}
          lead={{
            ...lead,
            photo: leadDoctor && { ...leadDoctor.photo, src: "/images/web-ready/founder-clinician-portrait.webp" },
          }}
        />

        <div className="mt-10">
          <div className="flex items-center gap-3">
            <h3 className="font-body text-xs leading-[1.4] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
              Your postpartum support team
            </h3>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border)]" />
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {postpartumClinicians.teamMembers.map((member, index) => {
              const doctor = getDoctorBySlug(member.id);
              const portraitSrc = {
                "dr-adithi-nair": undefined,
                "dr-deepika-sivathanu": "/images/doctors/dr-deepika-sivathanu.jpg",
                "sheethal-sathya": "/images/doctors/sheethal-sathya-clinic.webp",
                deepa: undefined,
              }[member.id];
              const photo = doctor && portraitSrc
                ? { ...doctor.photo, src: portraitSrc }
                : doctor?.photo;
              const objectPosition = {
                "dr-adithi-nair": "50% 0%",
                "sheethal-sathya": undefined,
                deepa: "50% 22%",
                "dr-deepika-sivathanu": "50% 15%",
              }[member.id];

              return (
                <CareTeamCard
                  key={member.id}
                  doctor={{ ...member, photo }}
                  index={index + 1}
                  objectPosition={objectPosition}
                  largePortrait
                />
              );
            })}
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}
