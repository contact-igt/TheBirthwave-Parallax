import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { lactationClinicians } from "@/content/pages/lactation";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

/**
 * Section 10 — Meet Your Lactation Care Professional ("The Person Behind Your Care").
 * Lead spotlight card for Sheethal Sathya paired with coordinated paediatric & obstetric support.
 */
export function LactationClinician() {
  const lead = lactationClinicians.lead;

  return (
    <section
      id="lactation-clinician"
      aria-labelledby="lactation-clinician-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-gradient-to-b from-paper-dim/55 via-paper to-paper-dim/35 ${styles.sectionCompact}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta" />
              <p className="eyebrow">{lactationClinicians.eyebrow}</p>
            </div>
            <h2
              id="lactation-clinician-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationClinicians.heading}
            </h2>
            <p className="mt-4 border-l-2 border-terracotta/55 pl-3.5 text-xs leading-relaxed text-ink-soft sm:text-sm">
              {lactationClinicians.disclaimer}
            </p>
            <p className="mt-3 text-xs text-ink-soft">{lactationClinicians.note}</p>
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

        <div className="mt-9">
          <h3 className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
            {lactationClinicians.medicalSupportHeading}
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {lactationClinicians.medicalSupport.map((doctor, index) => (
              <article key={doctor.id} className={styles.careCard}>
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-20 shrink-0">
                      <PortraitPlaceholder
                        photo={doctor.photo}
                        index={index + 1}
                        shape="arch"
                        corner="tr"
                        sizes="80px"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-flex items-center rounded-full bg-paper-dim px-2.5 py-0.5 font-body text-[0.65rem] font-semibold tracking-[0.04em] text-terracotta-deep uppercase">
                        {doctor.role}
                      </span>
                      <h4 className="mt-1.5 font-display text-lg font-semibold text-ink">
                        {doctor.name}
                      </h4>
                      <p className="mt-0.5 font-body text-xs text-ink-soft">
                        {doctor.credentials}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-1.5 border-t border-[var(--color-border)] pt-3 text-[0.8125rem] leading-[1.58] text-ink-soft">
                    {doctor.bio.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3">
                  <Link
                    href={doctor.profileHref}
                    className="inline-flex items-center gap-1 font-body text-xs font-semibold text-terracotta-deep underline underline-offset-4 hover:text-ink"
                  >
                    <span>View profile</span>
                    <ArrowRight aria-hidden="true" className="size-3" />
                  </Link>
                  <Link
                    href={doctor.pathwayHref}
                    className="inline-flex items-center gap-1 font-body text-xs font-semibold text-sky-deep hover:text-ink"
                  >
                    <span>{doctor.pathwayLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
