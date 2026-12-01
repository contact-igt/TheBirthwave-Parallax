import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--lac-band-alt)] ${styles.sectionCompact}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-5">
            <div>
              <p className="eyebrow">{lactationPumping.eyebrow}</p>
              <h2
                id="lactation-pumping-heading"
                className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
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
              <h3 className="font-display text-base font-semibold text-ink">
                {lactationPumping.practicalTitle}
              </h3>
              <div className="mt-2 space-y-1.5 text-sm leading-[1.6] text-ink-soft">
                {lactationPumping.practicalBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <Link href={lactationPumping.cta.href} className={styles.primaryBtn}>
                <span>{lactationPumping.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {lactationPumping.items.map((item) => (
              <article key={item.number} className={styles.careCard}>
                <div>
                  <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep">
                    {item.number}
                  </span>
                  <h3 className="mt-2 font-display text-base leading-snug font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.8125rem] leading-[1.58] text-ink-soft">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
