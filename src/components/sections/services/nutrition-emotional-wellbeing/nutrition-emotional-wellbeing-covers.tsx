import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { nutritionCovers } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

const COVER_ARTWORK = {
  utensils: "nutrition-covers-balanced.webp",
  calendar: "nutrition-covers-stages.webp",
  apple: "nutrition-covers-nausea.webp",
  droplet: "nutrition-covers-nutrients.webp",
  activity: "nutrition-covers-metabolic.webp",
  stethoscope: "nutrition-covers-medical.webp",
} as const;

/**
 * Section 04 — Nutrition During Pregnancy ("Nourishment That Fits Your Life").
 */
export function NutritionCovers() {
  return (
    <section
      id="nutrition-covers"
      aria-labelledby="nutrition-covers-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact} ${styles.consultationBackground}`}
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
              sizes="(max-width: 1023px) 92vw, 42vw"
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
              <Link href={nutritionCovers.cta.href} className={`${styles.primaryBtn} ${styles.responsiveCta}`}>
                <span>{nutritionCovers.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-display text-[clamp(1.25rem,1.1rem+0.5vw,1.5rem)]! leading-tight font-semibold text-ink">
              {nutritionCovers.gridHeading}
            </h3>

            <ol role="list" className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {nutritionCovers.items.map((item) => {
                return (
                  <li
                    key={item.number}
                    className={`group relative flex min-w-0 flex-col gap-4 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white p-4 shadow-sm transition-[transform,border-color,box-shadow,background-color] duration-300 ease-[var(--ease-signature)] hover:-translate-y-1.5 hover:border-terracotta/65 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_4%,white)] hover:shadow-[0_22px_38px_-22px_rgba(74,45,36,0.42)] focus-within:-translate-y-1.5 focus-within:border-terracotta/65 focus-within:shadow-[0_22px_38px_-22px_rgba(74,45,36,0.32)] motion-reduce:transform-none motion-reduce:transition-none ${styles.coverCard} lg:p-5`}
                  >
                    <div className="relative flex justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute start-0 top-0 grid size-9 place-items-center rounded-full bg-terracotta-deep text-sm font-semibold tabular-nums text-white"
                      >
                        {item.number}
                      </span>
                      <Image
                        src={`/images/services/${COVER_ARTWORK[item.icon]}`}
                        alt=""
                        width={320}
                        height={320}
                        sizes="(min-width: 1024px) 128px, 112px"
                        className={`size-28 object-contain mix-blend-multiply transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-110 lg:size-32 ${styles.coverArtwork}`}
                      />
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-display text-[1.125rem] leading-tight font-semibold text-ink sm:text-card-title">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-[1.62] text-ink-soft sm:text-[0.9375rem]">
                        {item.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}
