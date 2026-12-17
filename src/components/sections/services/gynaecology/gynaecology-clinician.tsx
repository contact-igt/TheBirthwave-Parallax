import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { hasDoctorProfilePage } from "@/content/doctors-content";
import { gynaecologyClinicians } from "@/content/pages/gynaecology";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

/**
 * Section 08 — The People Behind Your Care ("Doctor-Led Women's Healthcare").
 * Editorial split layout pairing section context with a signature spotlight card.
 */
export function GynaecologyClinician() {
  const isSingle = gynaecologyClinicians.clinicians.length === 1;

  return (
    <section
      id="gynaecology-clinician"
      aria-labelledby="gynaecology-clinician-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.clinicianBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div
          className={
            isSingle
              ? "grid items-center gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10"
              : "space-y-8"
          }
        >
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta" />
              <p className="eyebrow">{gynaecologyClinicians.eyebrow}</p>
            </div>
            <h2
              id="gynaecology-clinician-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyClinicians.heading}
            </h2>
            <p className="mt-4 border-l-2 border-terracotta/55 pl-3.5 text-sm leading-relaxed text-ink-soft">
              {gynaecologyClinicians.note}
            </p>
          </div>

          <div
            className={
              isSingle
                ? "w-full"
                : "grid grid-cols-1 gap-5 lg:grid-cols-2"
            }
          >
            {gynaecologyClinicians.clinicians.map((clinician, index) => (
              <article
                key={clinician.id}
                className="relative overflow-hidden rounded-2xl rounded-tr-[2.75rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_18px_42px_-28px_rgba(36,26,23,0.2)] sm:p-6"
              >
                <div className="grid items-center gap-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 xl:grid-cols-[15rem_minmax(0,1fr)]">
                  <div className="relative z-10 mx-auto w-full max-w-52 sm:mx-0 sm:max-w-none">
                    <PortraitPlaceholder
                      photo={clinician.photo}
                      index={index}
                      shape="arch"
                      corner="tr"
                      accentWash
                      className="[&_img]:origin-[50%_60%] [&_img]:scale-[1.35]"
                      sizes="(min-width: 1280px) 324px, (min-width: 640px) 238px, 281px"
                    />
                  </div>

                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded-full bg-terracotta/15 px-3 py-1 font-body text-[0.6875rem] font-semibold tracking-[0.06em] uppercase text-terracotta-deep">
                      {clinician.role}
                    </span>

                    <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                        {clinician.name}
                      </h3>
                      {hasDoctorProfilePage(clinician.id) ? (
                        <Link
                          href={`/doctors/${clinician.id}`}
                          className="inline-flex items-center gap-1 font-body text-xs font-medium text-terracotta-deep underline underline-offset-4 hover:text-ink"
                        >
                          <span>View profile</span>
                          <ArrowRight aria-hidden="true" className="size-3" />
                        </Link>
                      ) : null}
                    </div>

                    <p className="mt-1 font-body text-xs font-medium text-ink-soft">
                      {clinician.credentials}
                    </p>

                    <div className="mt-3.5 space-y-2 border-t border-[var(--color-border)] pt-3.5 text-[0.84rem] leading-[1.62] text-ink-soft">
                      {clinician.bio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <div className={`mt-5 gap-2.5 ${styles.cardActions}`}>
                      {isSingle ? (
                        <Link href="/contact?service=gynaecology#contact-form" className={styles.primaryBtn}>
                          <span>BOOK A GYNAECOLOGY CONSULTATION</span>
                          <ArrowRight aria-hidden="true" className="size-3.5" />
                        </Link>
                      ) : null}
                      <Link href={clinician.cta.href} className={styles.secondaryBtn}>
                        <span>{clinician.cta.label}</span>
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </GynaecologyReveal>
    </section>
  );
}
