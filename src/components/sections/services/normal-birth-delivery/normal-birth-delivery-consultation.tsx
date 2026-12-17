import { CalendarClock, Check, CircleAlert, ClipboardCheck, ClipboardPlus, Heart, MessagesSquare } from "@/components/ui/lucide";
import { normalBirthConsultation } from "@/content/normal-birth-delivery-landing-content";
import { Button } from "@/components/ui/button";
import { CareStepsSection } from "../shared/care-steps-section";

const stepIcons = [Heart, MessagesSquare, ClipboardPlus, CalendarClock, ClipboardCheck] as const;

export function NormalBirthConsultation() {
  const { eyebrow, heading, intro, steps, checklist, cta } = normalBirthConsultation;

  return (
    <CareStepsSection
      id="nbd-consultation"
      eyebrow={eyebrow}
      heading={heading}
      intro={intro}
      steps={steps.map((step, index) => ({ ...step, icon: stepIcons[index] }))}
      decorateLastStep
      cardClassName="bg-paper"
    >
      <div className="mt-7 grid items-center gap-5 rounded-3xl bg-linear-to-r from-[#f8ddd5] to-[#f9e5df] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-6">
        <span className="grid size-14 place-items-center rounded-full bg-paper/70 text-terracotta-deep sm:size-20">
          <CircleAlert aria-hidden="true" className="size-8 sm:size-10" />
        </span>
        <div className="min-w-0 sm:border-s sm:border-terracotta/60 sm:ps-5">
          <h3 className="text-[clamp(1.25rem,1.1rem+0.45vw,1.625rem)]! font-semibold leading-tight text-ink">{checklist.title}</h3>
          <ul role="list" className="mt-3 grid gap-x-5 gap-y-2 text-base leading-snug text-ink-soft md:grid-cols-2">
            {checklist.items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-terracotta-deep text-white"><Check className="size-3" /></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-base leading-snug text-ink-soft">{checklist.note}</p>
        </div>
        <div className="flex justify-center sm:col-span-full">
          <Button href={cta.href} variant="primary" className="max-w-full rounded-full text-center whitespace-normal [&>svg]:shrink-0">{cta.label}</Button>
        </div>
      </div>
    </CareStepsSection>
  );
}
