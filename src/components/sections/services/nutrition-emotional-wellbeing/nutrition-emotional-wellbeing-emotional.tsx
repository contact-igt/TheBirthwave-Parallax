import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { nutritionEmotionalSupport } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

const emotionalArtwork = {
  heartPulse: "nutrition-support-anxiety.webp",
  cloudSun: "nutrition-support-low-mood.webp",
  shield: "nutrition-support-labour.webp",
  moon: "nutrition-support-stress-sleep.webp",
  sparkles: "nutrition-support-identity.webp",
  users: "nutrition-support-relationships.webp",
} as const;

/**
 * Section 03 — Mental & Emotional Well-being During Pregnancy ("Space For How You Feel").
 */
export function NutritionEmotionalSupport() {
  return (
    <section
      id="nutrition-emotional"
      aria-labelledby="nutrition-emotional-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-[var(--nutr-band-alt)] ${styles.sectionCompact} ${styles.emotionalBackground}`}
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
            sizes="(max-width: 1023px) 92vw, 42vw"
          />
        </div>

        <h3 className="mt-9 font-display text-[clamp(1.375rem,1.15rem+0.9vw,2rem)]! leading-tight font-semibold tracking-[var(--tracking-tight)] text-ink">
          {nutritionEmotionalSupport.cardsHeading}
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {nutritionEmotionalSupport.items.map((item) => {
            return (
              <article key={item.number} className={`relative min-w-0 rounded-3xl border border-[var(--color-border)] p-5 shadow-sm lg:p-6 ${styles.emotionalCard}`}>
                <span aria-hidden="true" className="absolute start-5 top-5 grid size-9 place-items-center rounded-full bg-terracotta-deep text-sm font-semibold text-white lg:start-6 lg:top-6">
                  {item.number}
                </span>
                <Image
                  src={`/images/services/${emotionalArtwork[item.icon]}`}
                  alt=""
                  width={320}
                  height={320}
                  sizes="(min-width: 1024px) 128px, 112px"
                  className="mx-auto mb-4 size-28 object-contain lg:size-32"
                />
                <div>
                  <h4 className="font-display text-[clamp(1.125rem,1rem+0.5vw,1.5rem)]! leading-tight font-semibold text-ink">
                    {item.title}
                  </h4>

                  <div className="mt-2 space-y-3 text-base leading-relaxed text-ink-soft">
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
          <Link href={nutritionEmotionalSupport.cta.href} className={`${styles.primaryBtn} w-full px-4 sm:w-auto sm:px-[1.375rem]`}>
            <span className="text-balance text-center sm:text-start">{nutritionEmotionalSupport.cta.label}</span>
            <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
          </Link>
        </div>
      </NutritionReveal>
    </section>
  );
}
