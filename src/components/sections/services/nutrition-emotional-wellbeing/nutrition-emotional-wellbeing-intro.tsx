import { Brain, MessageCircle, Utensils, Waves } from "@/components/ui/lucide";
import { nutritionUnderstanding } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

const questionIcons = {
  anxiety: Brain,
  nutrition: Utensils,
  overwhelm: Waves,
  support: MessageCircle,
};

/**
 * Section 02 — Understanding Your Well-being ("More Than Physical Changes").
 */
export function NutritionIntro() {
  return (
    <section
      id="nutrition-intro"
      aria-labelledby="nutrition-intro-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact} ${styles.introBackground}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.16fr_0.56fr] lg:items-start lg:gap-10">
          <div className="max-w-md">
            <p className="eyebrow">{nutritionUnderstanding.eyebrow}</p>
            <h2
              id="nutrition-intro-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.6vw,2.4rem)] leading-[1.12] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {nutritionUnderstanding.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {nutritionUnderstanding.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-5 border-l-2 border-terracotta pl-3.5 text-xs leading-[1.6] font-medium text-ink sm:text-sm">
              {nutritionUnderstanding.reassurance}
            </p>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
              {nutritionUnderstanding.questionsHeading}
            </h3>

            <dl className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {nutritionUnderstanding.questions.map((item) => {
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
            <NutritionImage
              imageKey="wellbeing"
              corner="none"
              aspect="aspect-[3/4]"
              className={styles.archVertical}
              sizes="(max-width: 1023px) 240px, 240px"
            />
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}
