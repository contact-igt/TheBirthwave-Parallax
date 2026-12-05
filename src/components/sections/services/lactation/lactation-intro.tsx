import Link from "next/link";
import { ArrowRight, Baby, Droplet, HeartHandshake, HeartPulse, Milk } from "@/components/ui/lucide";
import { lactationUnderstanding } from "@/content/pages/lactation";
import { LactationImage } from "./lactation-image";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

const questionIcons = {
  latch: Baby,
  discomfort: HeartPulse,
  milkSupply: Droplet,
  bottleSupport: Milk,
} as const;

/**
 * Section 02 — Understanding Breastfeeding ("Every Feeding Journey Is Different").
 */
export function LactationIntro() {
  return (
    <section
      id="lactation-intro"
      aria-labelledby="lactation-intro-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.introBackdrop}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.16fr_0.56fr] lg:items-start lg:gap-10">
          <div className="max-w-md">
            <p className="eyebrow">{lactationUnderstanding.eyebrow}</p>
            <h2
              id="lactation-intro-heading"
              className="mt-3 font-display leading-[1.12] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationUnderstanding.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {lactationUnderstanding.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 flex flex-col items-start gap-3 rounded-2xl border border-[var(--color-border)] border-l-4 border-l-terracotta bg-white p-4 shadow-[0_10px_24px_-22px_rgba(36,26,23,0.22)] sm:flex-row">
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
              >
                <HeartHandshake className="size-4" strokeWidth={1.75} />
              </span>
              <div className="space-y-1 text-sm leading-[1.6] font-medium text-ink">
                {lactationUnderstanding.reassurance.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Link href={lactationUnderstanding.cta.href} className={`${styles.primaryBtn} sm:w-auto`}>
                <span className="min-w-0 text-balance">{lactationUnderstanding.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className={`font-body font-semibold text-terracotta-deep uppercase ${styles.subEyebrow}`}>
              {lactationUnderstanding.questionsHeading}
            </h3>

            <dl className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {lactationUnderstanding.questions.map((item) => {
                const Icon = questionIcons[item.icon];

                return (
                  <div key={item.question} className="py-3.5">
                    <dt className="flex items-start gap-2.5 font-display text-base leading-snug font-semibold text-ink">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-paper-dim/75 text-terracotta-deep"
                      >
                        <Icon className="size-3.5" strokeWidth={1.75} />
                      </span>
                      <span>{item.question}</span>
                    </dt>
                    <dd className="mt-1.5 pl-8.5 text-sm leading-[1.58] text-ink-soft">
                      {item.answer}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="mx-auto w-full max-w-[240px] lg:max-w-none">
            <LactationImage
              imageKey="understanding"
              corner="none"
              aspect="aspect-[3/4]"
              className={styles.archVertical}
              sizes="(max-width: 1023px) 240px, 240px"
            />
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
