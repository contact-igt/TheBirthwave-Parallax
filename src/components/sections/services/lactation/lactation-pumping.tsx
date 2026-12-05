import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { lactationPumping } from "@/content/pages/lactation";
import { LactationImage } from "./lactation-image";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

/**
 * Section 07 — Expressing, Pumping & Returning to Work ("When Feeding Routines Change").
 */
export function LactationPumping() {
  return (
    <section
      id="lactation-pumping"
      aria-labelledby="lactation-pumping-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.pumpingBackdrop}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-5">
            <div>
              <p className="eyebrow">{lactationPumping.eyebrow}</p>
              <h2
                id="lactation-pumping-heading"
                className="mt-3 font-display leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
              >
                {lactationPumping.heading}
              </h2>

              <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
                {lactationPumping.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <LactationImage
              imageKey="pumping"
              corner="tl"
              aspect="aspect-[16/10]"
              sizes="(max-width: 1023px) 92vw, 440px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
              <h3 className={`font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                {lactationPumping.practicalTitle}
              </h3>
              <div className="mt-2 space-y-1.5 text-sm leading-[1.6] text-ink-soft">
                {lactationPumping.practicalBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <Link href={lactationPumping.cta.href} className={`${styles.primaryBtn} sm:w-auto`}>
                <span className="min-w-0 text-balance">{lactationPumping.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {lactationPumping.items.map((item) => (
              <article key={item.number} className={styles.careCard}>
                <div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 min-w-10 shrink-0 items-center justify-center rounded-full border border-terracotta-deep/20 bg-paper-dim px-2.5 font-body text-xs leading-none font-bold tabular-nums text-terracotta-deep"
                  >
                    {item.number}
                  </span>
                  <h3 className={`mt-3.5 font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.58] text-ink-soft">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
