import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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

  return (
    <section
      id="postpartum-clinician"
      aria-labelledby="postpartum-clinician-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-gradient-to-b from-paper-dim/55 via-paper to-paper-dim/35 ${styles.sectionCompact}`}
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
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-terracotta via-coral/75 to-sky/75"
            />

            <div className="grid items-center gap-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <div className="relative z-10 mx-auto w-44 sm:mx-0 sm:w-full">
                <PortraitPlaceholder
                  photo={lead.photo}
                  index={0}
                  shape="arch"
                  corner="tr"
                  accentWash
                  sizes="(max-width: 639px) 176px, 176px"
                />
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center rounded-full bg-terracotta/15 px-3 py-1 font-body text-[0.6875rem] font-semibold tracking-[0.06em] uppercase text-terracotta-deep">
                  {lead.role}
                </span>

                <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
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
                  <Link href={lead.cta.href} className={styles.primaryBtn}>
                    <span>{lead.cta.label}</span>
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {postpartumClinicians.teamMembers.map((member, index) => (
            <article key={member.id} className={styles.careCard}>
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="w-18 shrink-0">
                    <PortraitPlaceholder
                      photo={member.photo}
                      index={index + 1}
                      shape="arch"
                      corner="tr"
                      sizes="72px"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded-full bg-paper-dim px-2 py-0.5 font-body text-[0.625rem] font-semibold tracking-[0.04em] text-terracotta-deep uppercase">
                      {member.role}
                    </span>
                    <h3 className="mt-1.5 font-display text-base leading-snug font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 font-body text-[0.7rem] text-ink-soft">
                      {member.credentials}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 space-y-1.5 border-t border-[var(--color-border)] pt-3 text-[0.8125rem] leading-[1.56] text-ink-soft">
                  {member.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-2.5">
                <Link
                  href={member.profileHref}
                  className="inline-flex items-center gap-1 font-body text-xs font-semibold text-terracotta-deep underline underline-offset-4 hover:text-ink"
                >
                  <span>View profile</span>
                  <ArrowRight aria-hidden="true" className="size-3" />
                </Link>
                {"pathwayHref" in member && member.pathwayHref ? (
                  <Link
                    href={member.pathwayHref}
                    className="inline-flex items-center gap-1 font-body text-[0.7rem] font-semibold text-sky-deep hover:text-ink"
                  >
                    <span>{member.pathwayLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </PostpartumReveal>
    </section>
  );
}
