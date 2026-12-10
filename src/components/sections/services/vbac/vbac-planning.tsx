import { vbacAssessmentFactors, vbacPlanningLabour } from "@/content/pages/vbac";
import { VbacImage } from "./vbac-image";
import { VbacReveal } from "./vbac-reveal";
import { Baby, ClipboardList, MessageCircle, Sprout, RefreshCw } from "@/components/ui/lucide";

/**
 * Section 05 — WHAT MAY INFLUENCE THE DISCUSSION? / TOPICS COVERED:
 * Cleaner editorial strip with 5 numbered items, thin separators, and strong numbering.
 */
export function VbacAssessmentFactors() {
  const factorIcons = [Baby, ClipboardList, MessageCircle, Sprout, RefreshCw];
  return (
    <section id="vbac-assessment" aria-labelledby="vbac-assessment-heading" className="relative isolate overflow-hidden bg-paper section-pad border-t border-[var(--color-border)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/services/birth-prep-topics-background-v1.png')] bg-cover bg-center" />
      <VbacReveal className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">{vbacAssessmentFactors.eyebrow}</p>
          <h2 id="vbac-assessment-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {vbacAssessmentFactors.heading}
          </h2>
          <p className="mt-4 text-base font-medium text-ink sm:text-lg">
            {vbacAssessmentFactors.intro}
          </p>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-5">
          {vbacAssessmentFactors.factors.map((factor, idx) => {
            const Icon = factorIcons[idx];
            const placement = idx === 3 ? "lg:col-span-2 lg:col-start-2" : idx === 4 ? "lg:col-span-2 lg:col-start-4" : "lg:col-span-2";
            return (
              <article key={factor.title} className={`group relative flex min-h-72 flex-col items-center rounded-[1.75rem] border border-[color-mix(in_srgb,var(--color-terracotta)_22%,var(--color-border))] bg-white/90 px-6 pb-7 pt-16 text-center shadow-[0_18px_44px_-34px_rgba(65,40,30,0.42)] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:border-terracotta-deep hover:bg-ink hover:shadow-[0_28px_54px_-34px_rgba(36,26,23,0.5)] motion-reduce:transform-none motion-reduce:transition-none ${placement}`}>
                <div className="vbac-assessment-icon absolute -top-10 left-1/2 grid size-[5.25rem] -translate-x-1/2 place-items-center rounded-full border-[6px] border-white bg-[linear-gradient(145deg,color-mix(in_srgb,var(--color-paper)_82%,white),color-mix(in_srgb,var(--color-terracotta)_16%,white))] text-terracotta-deep shadow-[0_12px_28px_-14px_rgba(65,40,30,0.46)] transition-colors duration-300" aria-hidden="true">
                  <Icon className="vbac-assessment-icon-svg" size={32} strokeWidth={1.8} />
                </div>
                <span className="absolute right-[calc(50%-3.75rem)] top-[-2.5rem] grid size-8 place-items-center rounded-full border-2 border-white bg-terracotta-deep font-body text-xs font-semibold tabular-nums text-paper shadow-sm" aria-hidden="true">0{idx + 1}</span>
                <h3 style={{ fontSize: "1.125rem" }} className="font-semibold leading-snug text-ink transition-colors duration-300 group-hover:!text-[var(--color-paper)] motion-reduce:transition-none">{factor.title}</h3>
                <span className="my-4 h-1 w-12 rounded-full bg-terracotta-deep/80 transition-[width] duration-300 group-hover:w-20 motion-reduce:transition-none" aria-hidden="true" />
                <p className="text-sm leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 group-hover:!text-[var(--color-paper-dim)] motion-reduce:transition-none">{factor.body}</p>
              </article>
            );
          })}
        </div>
      </VbacReveal>
    </section>
  );
}

/**
 * Section 06 — PLANNING LABOUR AFTER A CAESAREAN / PREPARE FOR BIRTH:
 * Clean split: Left content with vertical structured list (icon, title, body, dividers); Right editorial image.
 */
export function VbacPlanningLabour() {
  return (
    <section id="vbac-planning" aria-labelledby="vbac-planning-heading" className="relative isolate overflow-hidden bg-[var(--vbac-sky-wash)] section-pad border-t border-[var(--color-border)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/natural-birth/natural-birth-flexibility-background-v1.png')] bg-cover bg-center" />
      <VbacReveal className="container-birthwave">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          {/* Left Column: Heading, intro, vertical preparation list */}
          <div className="max-w-xl">
            <p className="eyebrow">{vbacPlanningLabour.eyebrow}</p>
            <h2 id="vbac-planning-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
              {vbacPlanningLabour.heading}
            </h2>
            <p className="mt-4 text-base leading-[var(--leading-relaxed)] text-ink-soft sm:text-lg">
              {vbacPlanningLabour.intro}
            </p>

            {/* Vertical structured list with subtle dividers */}
            <div className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {vbacPlanningLabour.phases.map((phase, idx) => (
                <div key={phase.title} className="py-4.5 flex items-start gap-4">
                  <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-paper border border-[var(--color-border)] text-terracotta-deep font-body text-xs font-semibold shadow-2xs">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="font-body text-base font-semibold text-ink">{phase.title}</h3>
                    <p className="mt-1 text-sm leading-[var(--leading-relaxed)] text-ink-soft">{phase.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 border-l-2 border-terracotta pl-4 text-xs leading-relaxed text-ink-soft">
              {vbacPlanningLabour.requirementNote}
            </p>
          </div>

          {/* Right Column: Editorial Framed Media */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-tr-panel rounded-tl-sm rounded-br-sm rounded-bl-panel border border-[var(--color-border)] bg-paper shadow-sm p-2 sm:p-2.5">
              <VbacImage
                imageKey="planning"
                corner="br"
                aspect="aspect-[4/4.5] sm:aspect-[5/4] lg:aspect-[4/4.8]"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </VbacReveal>
    </section>
  );
}

// Backwards compatibility alias
export const VbacPlanning = VbacPlanningLabour;
