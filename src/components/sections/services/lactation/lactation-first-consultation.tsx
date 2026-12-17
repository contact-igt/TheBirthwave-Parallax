import Link from "next/link";
import { ArrowRight, Check } from "@/components/ui/lucide";
import { lactationFirstConsultation } from "@/content/pages/lactation";
import { ConsultationSteps } from "../shared/consultation-steps";
import { LactationImage } from "./lactation-image";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

/**
 * Section 09 — Your Lactation Consultation ("What To Expect").
 */
export function LactationFirstConsultation() {
  return (
    <section
      id="lactation-first-consultation"
      aria-labelledby="lactation-first-consultation-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.firstConsultationBackdrop}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-5">
            <LactationImage
              imageKey="firstConsultation"
              corner="tl"
              aspect="aspect-[16/11]"
              sizes="(max-width: 1023px) 92vw, 440px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
              <h3 className={`font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                {lactationFirstConsultation.bringTitle}
              </h3>
              <ul className="mt-3 space-y-2">
                {lactationFirstConsultation.bringItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.55] text-ink-soft">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
                    >
                      <Check className="size-3" strokeWidth={2.25} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[var(--color-border)] pt-3 text-xs font-medium text-ink-soft sm:text-sm">
                {lactationFirstConsultation.bringNote}
              </p>
            </div>
          </div>

          <div className="max-w-2xl">
            <p className="eyebrow">{lactationFirstConsultation.eyebrow}</p>
            <h2
              id="lactation-first-consultation-heading"
              className="mt-3 font-display leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationFirstConsultation.heading}
            </h2>

            <p className="mt-3 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {lactationFirstConsultation.intro}
            </p>

            <ConsultationSteps steps={lactationFirstConsultation.steps} stackOnMobile />

            <div className="mt-6">
              <Link
                href={lactationFirstConsultation.cta.href}
                className={`${styles.primaryBtn} w-full max-w-full text-center leading-snug sm:w-auto`}
              >
                <span className="min-w-0 text-balance">{lactationFirstConsultation.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
