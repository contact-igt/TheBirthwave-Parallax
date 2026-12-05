import { ClipboardList, Compass, Ear, RefreshCw, Sprout, StickyNote } from "@/components/ui/lucide";
import { nutritionApproach } from "@/content/pages/nutrition-emotional-wellbeing";
import { CareStepsSection } from "../shared/care-steps-section";

const STEP_ICONS = {
  ear: Ear,
  clipboard: ClipboardList,
  compass: Compass,
  sprout: Sprout,
  refresh: RefreshCw,
};

export function NutritionApproach() {
  const { eyebrow, heading, intro, steps, closingNote } = nutritionApproach;

  return (
    <CareStepsSection
      id="nutrition-approach"
      eyebrow={eyebrow}
      heading={heading}
      intro={intro.join(" ")}
      steps={steps.map(({ number, icon, title, summary, body }) => ({
        number,
        icon: STEP_ICONS[icon],
        title,
        body: `${summary} ${body}`,
      }))}
      lastStepIllustration="/images/services/nutrition-care-review.webp"
      cardClassName="bg-paper max-sm:flex max-sm:flex-col max-sm:items-start"
    >
      <p className="mt-7 flex items-start gap-3 rounded-3xl bg-linear-to-r from-[#f8ddd5] to-[#f9e5df] p-5 text-base leading-snug text-ink-soft sm:items-center sm:p-6">
        <StickyNote aria-hidden="true" className="size-5 shrink-0 text-terracotta-deep" />
        <span>{closingNote}</span>
      </p>
    </CareStepsSection>
  );
}
