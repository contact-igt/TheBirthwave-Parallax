import Link from "next/link";
import { ArrowRight, MapPin, CalendarDays, FileText, Pill, HeartPulse, CircleHelp } from "@/components/ui/lucide";
import { gynaecologyFaq, gynaecologyVisit } from "@/content/pages/gynaecology";
import { ServiceFaqSection } from "../shared/service-faq-section";
import { GynaecologyImage } from "./gynaecology-image";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

/**
 * Section 10 — Before Your Visit ("A Little Preparation Can Help").
 */
export function GynaecologyPractical() {
  return (
    <section
      id="gynaecology-visit"
      aria-labelledby="gynaecology-visit-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.visitBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
          <div>
            <p className="eyebrow">{gynaecologyVisit.eyebrow}</p>
            <h2
              id="gynaecology-visit-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyVisit.heading}
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {gynaecologyVisit.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className={`mt-6 ${styles.visitChecklistHeading}`}>
              {gynaecologyVisit.checklistHeading}
            </h3>

            <dl className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {gynaecologyVisit.items.map((item, index) => (
                <div key={item.label} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr] sm:gap-5">
                  <dt className="flex items-start gap-2 font-body text-sm font-semibold text-ink">
                    <span aria-hidden="true" className="mt-0.5 shrink-0 text-terracotta-deep">
                      {index === 0 ? <CalendarDays className="size-4" /> : index === 1 ? <FileText className="size-4" /> : index === 2 ? <Pill className="size-4" /> : index === 3 ? <HeartPulse className="size-4" /> : <CircleHelp className="size-4" />}
                    </span>
                    <span>{item.label}</span>
                  </dt>
                  <dd className="text-sm leading-[1.58] text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-xs font-medium text-ink-soft sm:text-sm">
              {gynaecologyVisit.closing}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <GynaecologyImage
              imageKey="visit"
              corner="tr"
              aspect="aspect-[16/9]"
              sizes="(max-width: 1023px) 92vw, 460px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
              <p className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
                {gynaecologyVisit.locationHeading}
              </p>

              <div className="mt-3 flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-terracotta-deep" />
                <div>
                  <p className="font-display text-base font-semibold text-ink">
                    {gynaecologyVisit.clinicName}
                  </p>
                  <div className="mt-1 space-y-0.5 text-sm leading-relaxed text-ink-soft">
                    {gynaecologyVisit.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs text-ink-soft sm:text-sm">{gynaecologyVisit.note}</p>

              <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                <Link href={gynaecologyVisit.cta.href} className={styles.primaryBtn}>
                  <span>{gynaecologyVisit.cta.label}</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </GynaecologyReveal>
    </section>
  );
}

/**
 * Section 11 — Frequently Asked Questions ("Good to Know").
 */
export function GynaecologyFaq() {
  return (
    <ServiceFaqSection
      id="gynaecology-faq"
      eyebrow={gynaecologyFaq.eyebrow}
      heading={gynaecologyFaq.heading}
      items={gynaecologyFaq.items}
      media={gynaecologyFaq.media}
    />
  );
}
