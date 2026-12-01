import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDoctorBySlug } from "@/content/doctors-content";
import { postpartumClinicians } from "@/content/pages/postpartum-care";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import { CareTeamCard } from "../care-team-card";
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
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.careTeamBackdrop}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta" />
              <p className="eyebrow">{postpartumClinicians.eyebrow}</p>
            </div>
            <h2
              id="postpartum-clinician-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {postpartumClinicians.heading}
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {postpartumClinicians.intro}
            </p>
            <p className="mt-4 border-l-2 border-terracotta/55 pl-3.5 text-xs leading-relaxed text-ink-soft sm:text-sm">
              {postpartumClinicians.note}
            </p>
          </div>

          <article className="relative overflow-hidden rounded-2xl rounded-tr-[2.75rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_18px_42px_-28px_rgba(36,26,23,0.2)] sm:p-6">
            <div className="grid items-center gap-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6 xl:grid-cols-[16rem_minmax(0,1fr)]">
              {leadDoctor && (
                <div className="mx-auto w-full max-w-64 sm:mx-0">
                  <PortraitPlaceholder
                    photo={{ ...leadDoctor.photo, src: "/images/web-ready/founder-clinician-portrait.webp" }}
                    shape="arch"
                    sizes="(min-width: 1280px) 256px, (min-width: 640px) 208px, 256px"
                  />
                </div>
              )}

              <div className="min-w-0">
                <span className="inline-flex items-center rounded-full bg-terracotta/15 px-3 py-1 font-body text-[0.6875rem] font-semibold tracking-[0.06em] uppercase text-terracotta-deep">
                  {lead.role}
                </span>

                <h3 className={`mt-2.5 font-display text-xl font-semibold text-ink sm:text-2xl ${styles.featuredClinicianName}`}>
                  {lead.name}
                </h3>

                <p className="mt-1 font-body text-xs font-medium text-ink-soft">
                  {lead.credentials}
                </p>

                <div className="mt-3.5 space-y-2 border-t border-[var(--color-border)] pt-3.5 text-[0.84rem] leading-[1.62] text-ink-soft">
                  {lead.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link href={lead.cta.href} className={`${styles.primaryBtn} w-full text-center sm:w-auto`}>
                    <span>{lead.cta.label}</span>
                    <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </Link>
                  <Link
                    href={lead.profileHref}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-paper-dim px-4 py-2.5 font-body text-xs font-semibold text-terracotta-deep transition-colors hover:bg-terracotta/20 sm:w-auto"
                  >
                    <span>View profile</span>
                    <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>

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
