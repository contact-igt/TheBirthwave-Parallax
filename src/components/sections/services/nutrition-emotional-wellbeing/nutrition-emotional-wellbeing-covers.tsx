import Link from "next/link";
import {
  Activity,
  Apple,
  ArrowRight,
  Calendar,
  Droplet,
  Stethoscope,
  Utensils,
} from "lucide-react";
import { nutritionCovers } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

const NUTRITION_ICONS = {
  utensils: Utensils,
  calendar: Calendar,
  apple: Apple,
  droplet: Droplet,
  activity: Activity,
  stethoscope: Stethoscope,
} as const;

/**
 * Section 04 — Nutrition During Pregnancy ("Nourishment That Fits Your Life").
 */
export function NutritionCovers() {
  return (
    <section
      id="nutrition-covers"
      aria-labelledby="nutrition-covers-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-5">
            <div>
              <p className="eyebrow">{nutritionCovers.eyebrow}</p>
              <h2
                id="nutrition-covers-heading"
                className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
              >
                {nutritionCovers.heading}
              </h2>

              <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
                {nutritionCovers.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <NutritionImage
              imageKey="nutrition"
              corner="tl"
              aspect="aspect-[16/10]"
              sizes="(max-width: 1023px) 92vw, 440px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5">
              <h3 className="font-display text-base font-semibold text-ink">
                {nutritionCovers.habitsTitle}
              </h3>
              <div className="mt-2 space-y-2 text-sm leading-[1.6] text-ink-soft">
                {nutritionCovers.habitsBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <Link href={nutritionCovers.cta.href} className={styles.primaryBtn}>
                <span>{nutritionCovers.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
              {nutritionCovers.gridHeading}
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {nutritionCovers.items.map((item) => {
                const Icon = NUTRITION_ICONS[item.icon];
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
                      <p className="mt-2 text-[0.8125rem] leading-[1.58] text-ink-soft">
                        {item.body}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}
