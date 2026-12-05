import { vaginismusClinicians } from "@/content/pages/vaginismus";
import { getDoctorBySlug } from "@/content/doctors-content";
import { Button } from "@/components/ui/button";
import { CareTeamCard } from "../care-team-card";
import { ClinicianSpotlight } from "../shared/clinician-spotlight";
import spotlightStyles from "../shared/clinician-spotlight.module.css";
import { VaginismusReveal } from "./vaginismus-reveal";
import styles from "./vaginismus-page.module.css";

export function VaginismusClinician() {
  const [lead, ...team] = vaginismusClinicians.team;
  const leadDoctor = getDoctorBySlug(lead.slug);

  return (
    <section
      id="vaginismus-clinician"
      aria-labelledby="vaginismus-clinician-heading"
      className={`relative isolate border-t border-[var(--color-border)] section-pad ${spotlightStyles.careTeamBackdrop}`}
    >
      <VaginismusReveal className="container-birthwave">
        <ClinicianSpotlight
          headingId="vaginismus-clinician-heading"
          eyebrow={vaginismusClinicians.eyebrow}
          heading={vaginismusClinicians.heading}
          intro={vaginismusClinicians.intro}
          note={vaginismusClinicians.closing}
          primaryButtonClassName={styles.clinicianPrimaryButton}
          lead={{
            name: lead.name,
            role: lead.role,
            credentials: lead.credentials,
            bio: lead.description.split("\n\n"),
            photo: leadDoctor && { ...leadDoctor.photo, src: "/images/web-ready/founder-clinician-portrait.webp" },
            cta: vaginismusClinicians.cta,
            profileHref: lead.cta.href,
          }}
        />
        <div className="mt-10">
          <div className="flex items-center gap-3">
            <h3 className={styles.clinicianTeamHeading}>Your intimate wellness support team</h3>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border)]" />
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {team.map((member, index) => (
              <CareTeamCard
                key={member.slug}
                index={index + 1}
                largePortrait
                roleClassName={styles.clinicianRoleLabel}
                doctor={{
                  name: member.name,
                  role: member.role,
                  credentials: member.credentials,
                  bio: member.description.split("\n\n"),
                  profileHref: member.cta.href,
                  photo: getDoctorBySlug(member.slug)?.photo,
                }}
              />
            ))}
          </div>
        </div>
        <div className="mt-8">
          <Button href={vaginismusClinicians.cta.href} variant="primary">{vaginismusClinicians.cta.label}</Button>
        </div>
      </VaginismusReveal>
    </section>
  );
}
