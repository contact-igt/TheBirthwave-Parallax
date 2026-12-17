import { vbacConsultationCover, vbacBenefitsRisks } from "@/content/pages/vbac";
import { VbacReveal } from "./vbac-reveal";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "@/components/ui/lucide";

/**
 * Section 03 — WHAT A VBAC CONSULTATION MAY COVER / EVALUATION CRITERIA:
 * Refined 3-column flat editorial panels with subtle separators and light appearance.
 */
export function VbacConversation() {
  return (
    <section id="vbac-conversation" aria-labelledby="vbac-conversation-heading" className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper-dim/60 section-pad border-t border-[var(--color-border)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/natural-birth/natural-birth-preferences-background-v1.png')] bg-cover bg-center" />
      <VbacReveal className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">{vbacConsultationCover.eyebrow}</p>
          <h2 id="vbac-conversation-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {vbacConsultationCover.heading}
          </h2>
        </div>

        {/* 3-column flat editorial panels */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {vbacConsultationCover.topics.map((topic, idx) => (
            <article
              key={topic.title}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-white/85 p-6 shadow-[0_12px_30px_-26px_rgba(65,40,30,0.4)] transition-[transform,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta/55 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_14%,var(--color-paper))] focus-within:border-terracotta/55 focus-within:bg-[color-mix(in_srgb,var(--color-terracotta)_14%,var(--color-paper))] motion-reduce:transform-none motion-reduce:transition-none sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3 transition-colors duration-300 group-hover:border-terracotta/25 group-focus-within:border-terracotta/25 motion-reduce:transition-none">
                  <span className="inline-flex items-center gap-2 font-body text-[0.6875rem] font-semibold tracking-[0.14em] text-terracotta-deep uppercase transition-colors duration-300 group-hover:text-[var(--color-terracotta)] group-focus-within:text-[var(--color-terracotta)] motion-reduce:transition-none">
                    Topic <span className="grid size-6 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-terracotta)_14%,white)] font-display text-[0.6875rem] tracking-normal text-terracotta-deep transition-colors duration-300 group-hover:bg-[color-mix(in_srgb,var(--color-terracotta)_20%,var(--color-paper))] group-hover:text-terracotta-deep group-focus-within:bg-[color-mix(in_srgb,var(--color-terracotta)_20%,var(--color-paper))] group-focus-within:text-terracotta-deep motion-reduce:transition-none">0{idx + 1}</span>
                  </span>
                  <span className="grid size-8 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-terracotta)_12%,white)] text-terracotta-deep transition-colors duration-300 group-hover:bg-[color-mix(in_srgb,var(--color-terracotta)_24%,var(--color-paper))] group-hover:text-terracotta-deep group-focus-within:bg-[color-mix(in_srgb,var(--color-terracotta)_24%,var(--color-paper))] group-focus-within:text-terracotta-deep motion-reduce:transition-none" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2} /></span>
                </div>
                <h3 style={{ fontSize: "1.125rem" }} className="mt-4 font-semibold leading-snug text-ink transition-colors duration-300 group-hover:!text-[var(--color-ink)] group-focus-within:!text-[var(--color-ink)] motion-reduce:transition-none">{topic.title}</h3>
                <p className="mt-2.5 text-sm leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 group-hover:!text-[var(--color-ink-soft)] group-focus-within:!text-[var(--color-ink-soft)] motion-reduce:transition-none">{topic.body}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-transparent pt-3 text-sm font-medium tracking-wide text-terracotta-deep transition-colors duration-300 group-hover:border-terracotta/25 group-hover:!text-[var(--color-terracotta)] group-focus-within:border-terracotta/25 group-focus-within:!text-[var(--color-terracotta)] motion-reduce:transition-none">
                <span>Clinical focus</span>
                <span className="grid size-8 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-terracotta)_12%,white)] transition-[background-color,color,transform] duration-300 group-hover:translate-x-1 group-hover:bg-[color-mix(in_srgb,var(--color-terracotta)_24%,var(--color-paper))] group-hover:text-terracotta-deep group-focus-within:bg-[color-mix(in_srgb,var(--color-terracotta)_24%,var(--color-paper))] group-focus-within:text-terracotta-deep motion-reduce:transform-none motion-reduce:transition-none" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2} /></span>
              </div>
            </article>
          ))}
        </div>
      </VbacReveal>
    </section>
  );
}

/**
 * Section 04 — VBAC: BENEFITS, RISKS & ALTERNATIVES:
 * Structured 3-column comparison layout with aligned headings and visual emphasis on middle clinical-safeguards column.
 */
export function VbacBenefitsRisks() {
  return (
    <section id="vbac-benefits-risks" aria-labelledby="vbac-benefits-risks-heading" className="relative isolate overflow-hidden bg-[var(--vbac-coral-wash)] section-pad border-t border-[var(--color-border)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/natural-birth/natural-birth-support-background-v1.png')] bg-cover bg-center" />
      <VbacReveal className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">{vbacBenefitsRisks.eyebrow}</p>
          <h2 id="vbac-benefits-risks-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {vbacBenefitsRisks.heading}
          </h2>
          <p className="mt-4 text-base leading-[var(--leading-relaxed)] text-ink-soft sm:text-lg">
            {vbacBenefitsRisks.intro}
          </p>
        </div>

        {/* 3-column comparison matrix */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-8 items-stretch">
          {vbacBenefitsRisks.cards.map((card, idx) => {
            const isMiddle = idx === 1; // "Risks to understand" clinical safeguards column
            return (
              <div
                key={card.title}
                className={`group flex flex-col justify-between rounded-2xl border bg-white/85 p-6 shadow-[0_12px_30px_-26px_rgba(65,40,30,0.4)] transition-[transform,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta/55 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_14%,var(--color-paper))] focus-within:border-terracotta/55 focus-within:bg-[color-mix(in_srgb,var(--color-terracotta)_14%,var(--color-paper))] motion-reduce:transform-none motion-reduce:transition-none sm:p-8 ${
                  isMiddle
                    ? "relative border-2 border-terracotta/60 shadow-md"
                    : "border-[var(--color-border)] shadow-2xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3 transition-colors duration-300 group-hover:border-terracotta/25 group-focus-within:border-terracotta/25 motion-reduce:transition-none">
                    <span
                      className={`font-body text-xs font-semibold tracking-[var(--tracking-wider)] uppercase ${
                        isMiddle
                          ? "rounded-full bg-[var(--vbac-coral-wash)] px-3 py-1 text-terracotta-deep group-hover:bg-[color-mix(in_srgb,var(--color-terracotta)_20%,var(--color-paper))] group-hover:!text-[var(--color-ink)] group-focus-within:bg-[color-mix(in_srgb,var(--color-terracotta)_20%,var(--color-paper))] group-focus-within:!text-[var(--color-ink)]"
                          : "text-terracotta-deep group-hover:text-[var(--color-terracotta)] group-focus-within:text-[var(--color-terracotta)]"
                      }`}
                    >
                      {card.tag}
                    </span>
                    {isMiddle && (
                      <span className="text-[0.6875rem] font-semibold tracking-wider text-terracotta uppercase group-hover:text-[var(--color-terracotta)] group-focus-within:text-[var(--color-terracotta)]">
                        Safeguards
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: "1.25rem" }} className="mt-4 font-semibold leading-snug text-ink transition-colors duration-300 group-hover:!text-[var(--color-ink)] group-focus-within:!text-[var(--color-ink)] motion-reduce:transition-none">{card.title}</h3>
                  <p className="mt-3 text-sm leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 group-hover:!text-[var(--color-ink-soft)] group-focus-within:!text-[var(--color-ink-soft)] motion-reduce:transition-none">{card.body}</p>
                </div>

                <div className="mt-8 border-t border-[var(--color-border)] pt-4 transition-colors duration-300 group-hover:border-terracotta/25 group-focus-within:border-terracotta/25 motion-reduce:transition-none">
                  <span className="text-xs font-medium text-ink-soft transition-colors duration-300 group-hover:!text-[var(--color-ink-soft)] group-focus-within:!text-[var(--color-ink-soft)] motion-reduce:transition-none">
                    {idx === 0
                      ? "Physiological recovery & birth pathway"
                      : idx === 1
                      ? "Tertiary hospital & continuous monitoring"
                      : "Surgical planning & family clarity"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 max-w-2xl">
          <p className="border-l-2 border-terracotta pl-4 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {vbacBenefitsRisks.closing}
          </p>

          <div className="mt-8">
            <Button href={vbacBenefitsRisks.cta.href} variant="primary">
              {vbacBenefitsRisks.cta.label.replace(/\s*?$/, "")}
            </Button>
          </div>
        </div>
      </VbacReveal>
    </section>
  );
}

// Backwards compatibility alias if referenced anywhere
export const VbacInformed = VbacBenefitsRisks;
