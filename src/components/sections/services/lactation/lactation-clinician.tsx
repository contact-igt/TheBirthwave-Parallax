import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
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
  const roles = lead.role.split(" · ");

  return (
    <section
      id="lactation-clinician"
      aria-labelledby="lactation-clinician-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.clinicianBackdrop}`}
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
              className="mt-3 font-display leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationClinicians.heading}
            </h2>
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[var(--color-border)] border-l-4 border-l-terracotta bg-white p-4 shadow-[0_10px_24px_-22px_rgba(36,26,23,0.22)]">
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
              >
                <ShieldCheck className="size-4" strokeWidth={1.75} />
              </span>
              <div className="space-y-1.5">
                <p className="text-xs leading-relaxed font-medium text-ink sm:text-sm">
                  {lactationClinicians.disclaimer}
                </p>
                <p className="text-xs text-ink-soft">{lactationClinicians.note}</p>
              </div>
            </div>
          </div>

          <article className="relative overflow-hidden rounded-2xl rounded-tr-[2.75rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_18px_42px_-28px_rgba(36,26,23,0.2)] sm:p-6">
            <div className="grid items-center gap-6 sm:grid-cols-[12.5rem_1fr] sm:gap-7">
              <div className="relative z-10 mx-auto w-48 sm:mx-0 sm:w-full">
                <PortraitPlaceholder
                  photo={lead.photo}
                  index={0}
                  shape="arch"
                  corner="tr"
                  accentWash
                  objectPosition="50% 15%"
                  sizes="(max-width: 639px) 192px, 200px"
                />
              </div>

              <div className="min-w-0">
                <span className="flex w-full items-center justify-center rounded-3xl bg-terracotta/15 px-5 py-2.5 text-center font-body text-[0.6875rem] leading-relaxed font-semibold tracking-[0.06em] text-balance text-terracotta-deep uppercase sm:inline-flex sm:w-auto sm:rounded-full sm:px-4 sm:py-1.5 sm:leading-snug lg:flex lg:w-[92%] lg:justify-start lg:text-left">
                  <span>
                    {roles.slice(0, -1).join(" · ")}
                    <span className="lg:hidden">{" · "}</span>
                    <br className="hidden lg:block" />
                    {roles.at(-1)}
                  </span>
                </span>

                <h3 className={`mt-4 font-display font-semibold text-ink sm:mt-3 ${styles.leadClinicianName}`}>
                  {lead.name}
                </h3>

                <p className="mt-1 font-body text-xs font-medium text-ink-soft">
                  {lead.credentials}
                </p>

                <div className="mt-3.5 space-y-2 border-t border-[var(--color-border)] pt-3.5 text-sm leading-[1.62] text-ink-soft">
                  {lead.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                  <Link href={lead.cta.href} className={`${styles.primaryBtn} sm:w-auto`}>
                    <span className="min-w-0 text-balance">{lead.cta.label}</span>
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
            <h3 className={`shrink-0 font-body font-semibold text-terracotta-deep uppercase ${styles.subEyebrow}`}>
              {lactationClinicians.medicalSupportHeading}
            </h3>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border)]" />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {lactationClinicians.medicalSupport.map((doctor, index) => {
              const pathwayWords = doctor.pathwayLabel.split(" ");
              const pathwayLastWord = pathwayWords.pop();
              const pathwayLeadingText = pathwayWords.join(" ");

              return (
                <article
                  key={doctor.id}
                  className="relative flex flex-col justify-between overflow-hidden rounded-2xl rounded-tr-[2.25rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_14px_34px_-24px_rgba(36,26,23,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/55 hover:shadow-[0_18px_38px_-22px_rgba(36,26,23,0.24)] sm:p-6"
                >
                  <div className="grid items-start gap-6 sm:grid-cols-[11.5rem_1fr] sm:gap-6">
                    <div className="relative z-10 mx-auto w-44 sm:mx-0 sm:w-full">
                      <PortraitPlaceholder
                        photo={doctor.photo}
                        index={index + 1}
                        shape="arch"
                        corner="tr"
                        accentWash
                        objectPosition={doctor.id === "dr-santoshi-nandigam" ? "46% 18%" : "50% 15%"}
                        sizes="(max-width: 639px) 176px, 184px"
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="flex w-full items-center justify-center rounded-3xl bg-paper-dim px-5 py-2.5 text-center font-body text-[0.6875rem] leading-relaxed font-semibold tracking-[0.05em] text-balance text-terracotta-deep uppercase sm:inline-flex sm:w-auto sm:rounded-full sm:px-4 sm:py-1.5 sm:leading-snug">
                        {doctor.role}
                      </span>
                      <h4 className="mt-3.5 font-display text-xl leading-snug font-semibold text-ink sm:mt-2.5">
                        {doctor.name}
                      </h4>
                      <p className="mt-0.5 font-body text-xs font-medium text-ink-soft">
                        {doctor.credentials}
                      </p>

                      <div className="mt-3 space-y-2 border-t border-[var(--color-border)] pt-3 text-sm leading-[1.6] text-ink-soft">
                        {doctor.bio.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-[var(--color-border)] pt-4 sm:justify-between">
                    <Link
                      href={doctor.profileHref}
                      className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-paper-dim px-3.5 py-2 text-center font-body text-xs font-semibold text-terracotta-deep transition-colors hover:bg-terracotta/20 sm:min-h-9 sm:w-auto"
                    >
                      <span>View profile</span>
                      <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                    </Link>
                    <Link
                      href={doctor.pathwayHref}
                      className="inline-flex min-h-10 w-full items-center justify-center rounded-full border border-sky/30 bg-[color-mix(in_srgb,var(--color-sky)_8%,var(--color-paper))] px-3 py-2 text-center font-body text-[0.6875rem] leading-snug font-semibold text-sky-deep transition-colors hover:border-sky/55 hover:bg-[color-mix(in_srgb,var(--color-sky)_14%,var(--color-paper))] sm:min-h-9 sm:w-auto sm:px-3.5 sm:text-xs"
                    >
                      <span className="min-w-0 text-balance">
                        {pathwayLeadingText ? `${pathwayLeadingText} ` : ""}
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <span>{pathwayLastWord}</span>
                          <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                        </span>
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
