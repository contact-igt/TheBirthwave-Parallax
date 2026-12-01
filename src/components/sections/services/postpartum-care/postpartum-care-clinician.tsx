import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getDoctorBySlug } from "@/content/doctors-content";
import { postpartumClinicians } from "@/content/pages/postpartum-care";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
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
            <div className="grid items-center gap-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              {leadDoctor && (
                <div className="mx-auto w-full max-w-56 sm:mx-0">
                  <PortraitPlaceholder
                    photo={{
                      ...leadDoctor.photo,
                      src: "/images/doctors/dr-santoshi-nandigam.jpg",
                    }}
                    shape="arch"
                    objectPosition="46% 30%"
                    sizes="(min-width: 640px) 176px, 224px"
                  />
                </div>
              )}

              <div className="min-w-0">
                <span className="inline-flex items-center rounded-full bg-terracotta/15 px-3 py-1 font-body text-[0.6875rem] font-semibold tracking-[0.06em] uppercase text-terracotta-deep">
                  {lead.role}
                </span>

                <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className={`font-display text-xl font-semibold text-ink sm:text-2xl ${styles.featuredClinicianName}`}>
                    {lead.name}
                  </h3>
                  <Link
                    href={lead.profileHref}
                    className="inline-flex items-center gap-1 font-body text-xs font-medium text-terracotta-deep underline underline-offset-4 hover:text-ink"
                  >
                    <span>View profile</span>
                    <ArrowRight aria-hidden="true" className="size-3" />
                  </Link>
                </div>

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
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {postpartumClinicians.teamMembers.map((member) => {
            const doctor = getDoctorBySlug(member.id);
            const useWiderCrop = member.id === "deepa";
            const objectPosition = {
              "dr-adithi-nair": "50% 0%",
              "sheethal-sathya": "50% 48%",
              deepa: "50% 22%",
              "dr-deepika-sivathanu": doctor?.photoPosition ?? "50% 20%",
            }[member.id];
            const sizes = "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw";

            return (
              <article key={member.id} className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm focus-within:border-terracotta/55 hover:border-terracotta/55">
                {doctor?.photo.src && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper-dim">
                    {useWiderCrop && (
                      <Image
                        src={doctor.photo.src}
                        alt=""
                        fill
                        sizes={sizes}
                        className="scale-110 object-cover object-top blur-xl"
                      />
                    )}
                    <div className={useWiderCrop ? "absolute inset-y-0 inset-x-[10%]" : "absolute inset-0"}>
                      <Image
                        src={doctor.photo.src}
                        alt=""
                        fill
                        sizes={sizes}
                        className="object-cover"
                        style={{ objectPosition }}
                      />
                    </div>
                  </div>
                )}
                <div className="flex flex-col p-4 sm:p-5">
                  <header>
                    <p className="font-body text-[0.6875rem] font-semibold leading-snug tracking-[0.06em] text-terracotta-deep uppercase">
                      {member.role}
                    </p>
                    <h3 className="mt-1.5 text-card-title text-balance">
                      {member.name}
                    </h3>
                    <p className="mt-1 font-body text-xs leading-snug text-pretty text-ink-soft">
                      {member.credentials}
                    </p>
                  </header>

                  <div className="mt-3 space-y-1.5 border-t border-[var(--color-border)] pt-3 text-sm leading-[1.55] text-ink-soft sm:mt-3.5 sm:leading-relaxed">
                    {member.bio.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {"pathwayHref" in member && member.pathwayHref ? (
                    <Link
                      href={member.pathwayHref}
                      className="inline-flex min-h-8 items-center gap-1 font-body text-[0.75rem] font-semibold text-terracotta-deep underline-offset-4 hover:underline"
                    >
                      <span>{member.pathwayLabel}</span>
                      <ArrowUpRight aria-hidden="true" className="size-3" />
                    </Link>
                  ) : null}
                  <footer className="pt-4">
                    <Link
                      href={member.profileHref}
                      aria-label={`View profile for ${member.name}`}
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-paper-dim px-3.5 py-2 font-body text-xs font-semibold text-terracotta-deep hover:bg-terracotta/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-deep"
                    >
                      <span>View profile</span>
                      <ArrowRight aria-hidden="true" className="size-3" />
                    </Link>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </PostpartumReveal>
    </section>
  );
}
