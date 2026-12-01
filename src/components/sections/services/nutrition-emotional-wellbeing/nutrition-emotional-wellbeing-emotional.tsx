import Link from "next/link";
import {
  ArrowRight,
  CloudSun,
  HeartPulse,
  Moon,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { nutritionEmotionalSupport } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

const EMOTIONAL_ICONS = {
  heartPulse: HeartPulse,
  cloudSun: CloudSun,
  shield: ShieldCheck,
  moon: Moon,
  sparkles: Sparkles,
  users: Users,
} as const;

/**
 * Section 03 — Mental & Emotional Well-being During Pregnancy ("Space For How You Feel").
 */
export function NutritionEmotionalSupport() {
  return (
    <section
      id="nutrition-emotional"
      aria-labelledby="nutrition-emotional-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-[var(--nutr-band-alt)] ${styles.sectionCompact}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
          <div>
            <p className="eyebrow">{nutritionEmotionalSupport.eyebrow}</p>
            <h2
              id="nutrition-emotional-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {nutritionEmotionalSupport.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {nutritionEmotionalSupport.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <NutritionImage
            imageKey="emotional"
            corner="tr"
            aspect="aspect-[16/10]"
            sizes="(max-width: 1023px) 92vw, 480px"
          />
        </div>

        <h3 className="mt-9 font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
          {nutritionEmotionalSupport.cardsHeading}
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {nutritionEmotionalSupport.items.map((item) => {
            const Icon = EMOTIONAL_ICONS[item.icon];
            return (
              <article key={item.number} className={styles.careCard}>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="flex size-8 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
                    >
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-ink-soft/75">
                      {item.number}
                    </span>
                  </div>

                  <h4 className="mt-3.5 font-display text-[1.0625rem] leading-snug font-semibold text-ink">
                    {item.title}
                  </h4>

                  <div className="mt-2 space-y-2 text-[0.8125rem] leading-[1.58] text-ink-soft">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5">
          <p className="text-xs font-medium text-ink-soft sm:text-sm">
            {nutritionEmotionalSupport.closingNote}
          </p>
          <Link href={nutritionEmotionalSupport.cta.href} className={styles.primaryBtn}>
            <span>{nutritionEmotionalSupport.cta.label}</span>
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </NutritionReveal>
    </section>
  );
}
