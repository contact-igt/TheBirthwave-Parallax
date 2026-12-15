import type { CSSProperties } from "react";
import { birthPrepTeam } from "@/content/birth-preparation-landing-content";
import { getDoctorBySlug, doctors } from "@/content/doctors-content";
import { Button } from "@/components/ui/button";
import { BirthPrepReveal } from "./birth-preparation-reveal";
import { ClinicianSpotlight } from "../shared/clinician-spotlight";
import { CareTeamCard } from "../care-team-card";

/**
 * Section 07 — Meet the People Behind the Workshop.
 * Multidisciplinary team: Dr. Santoshi Nandigam, Sheethal Sathya, Dr. Deepika Sivathanu,
 * and Prenatal Yoga & Movement specialist facilitators.
 */
export function BirthPrepTeam() {
  return (
    <section
      id="birth-prep-team"
      aria-labelledby="birth-prep-team-heading"
      className="relative isolate overflow-hidden bg-paper section-pad"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/services/birth-prep-team-background-v1.jpg')] bg-cover bg-center" />

      <BirthPrepReveal mode="clinician" className="container-birthwave relative z-10">
        {(() => {
          const [leadMember, ...teamMembers] = birthPrepTeam.members;
          const leadDoctor = getDoctorBySlug(leadMember.slug);
          return (
            <>
              <div data-birth-prep-item style={{ "--birth-prep-index": 0 } as CSSProperties}>
              <ClinicianSpotlight
                headingId="birth-prep-team-heading"
                eyebrow={birthPrepTeam.eyebrow}
                heading={birthPrepTeam.heading}
                intro={birthPrepTeam.intro}
                note="Workshop education complements your regular pregnancy care. Discuss individual medical questions with your obstetrician."
                primaryButtonClassName="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-2.5 font-body text-xs font-semibold text-white transition-colors hover:bg-terracotta-deep"
                lead={{
                  ...leadMember,
                  bio: [leadMember.bio],
                  photo: leadDoctor?.photo,
                  cta: leadMember.cta,
                  profileHref: leadMember.cta.href,
                }}
              />
              </div>

              <div className="mt-10">
                <div className="flex items-center gap-3">
                  <h3 data-birth-prep-item style={{ "--birth-prep-index": 1 } as CSSProperties} className="font-body text-xs leading-[1.4] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">Your birth preparation team</h3>
                  <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border)]" />
                </div>
                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  {teamMembers.map((member, index) => {
                    const doctor = getDoctorBySlug(member.slug);
                    const doctorIndex = doctor ? doctors.findIndex((d) => d.slug === doctor.slug) : -1;
                    return (
                      <div key={member.slug} data-birth-prep-item data-service-motion-card style={{ "--birth-prep-index": index + 2 } as CSSProperties}>
                      <CareTeamCard
                        doctor={{
                          ...member,
                          bio: [member.bio],
                          photo: doctor?.photo,
                          profileHref: member.cta.href,
                        }}
                        index={doctorIndex >= 0 ? doctorIndex : index + 1}
                        largePortrait
                      />
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          );
        })()}

        <div data-birth-prep-item style={{ "--birth-prep-index": 4 } as CSSProperties} className="mt-12 flex justify-start">
          <Button href={birthPrepTeam.closingCta.href} variant="ghost">
            {birthPrepTeam.closingCta.label}
          </Button>
        </div>
      </BirthPrepReveal>
    </section>
  );
}
