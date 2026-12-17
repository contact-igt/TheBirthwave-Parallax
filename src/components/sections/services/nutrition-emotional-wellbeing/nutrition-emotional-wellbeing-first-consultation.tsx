import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { nutritionFirstConsultation } from "@/content/pages/nutrition-emotional-wellbeing";
import { ConsultationSteps } from "../shared/consultation-steps";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

/**
 * Section 09 — What to Expect From a Consultation ("Your First Step").
 */
export function NutritionFirstConsultation() {
  return (
    <section
      id="nutrition-first-consultation"
      aria-labelledby="nutrition-first-consultation-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--nutr-band-alt)] ${styles.sectionCompact} ${styles.firstConsultationBackground}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-5">
            <NutritionImage
              imageKey="firstStep"
              className={styles.firstConsultationPhoto}
              corner="tl"
              aspect="aspect-[16/11]"
              sizes="(max-width: 1023px) 92vw, 440px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
              <h3 className="font-display text-base! leading-snug font-semibold text-ink">
                {nutritionFirstConsultation.reassuranceTitle}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">
                {nutritionFirstConsultation.reassuranceBody}
              </p>
            </div>
          </div>

          <div className="max-w-2xl">
            <p className="eyebrow">{nutritionFirstConsultation.eyebrow}</p>
            <h2
              id="nutrition-first-consultation-heading"
              className={`mt-3 font-display font-semibold tracking-[var(--tracking-tight)] text-ink ${styles.firstConsultationHeading}`}
            >
              {nutritionFirstConsultation.heading}
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {nutritionFirstConsultation.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ConsultationSteps steps={nutritionFirstConsultation.steps} stackOnMobile />

            <div className="mt-6">
              <Link href={nutritionFirstConsultation.cta.href} className={styles.primaryBtn}>
                <span>{nutritionFirstConsultation.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}
