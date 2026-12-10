import { vbacIntro } from "@/content/pages/vbac";
import { VbacImage } from "./vbac-image";
import { VbacReveal } from "./vbac-reveal";

/**
 * Section 02 — BEGIN WITH YOUR FULL STORY:
 * Asymmetric editorial split: Left visual frame, Right heading, narrative, and stacked editorial pathway rows.
 */
export function VbacIntro() {
  return (
    <section id="vbac-story" aria-labelledby="vbac-story-heading" className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/services/birth-prep-starting-point-background-v1.png')] bg-cover bg-center" />
      <VbacReveal className="container-birthwave">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          {/* Left Column: Visual */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-tl-panel rounded-tr-sm rounded-br-panel rounded-bl-sm border border-[var(--color-border)] bg-paper shadow-sm p-2 sm:p-2.5">
              <VbacImage
                imageKey="consultation"
                corner="tl"
                aspect="aspect-[4/5] sm:aspect-[4/4.8]"
                className="w-full"
              />
            </div>
          </div>

          {/* Right Column: Narrative & Stacked Pathway Rows */}
          <div className="max-w-xl">
            <p className="eyebrow">{vbacIntro.eyebrow}</p>
            <h2 id="vbac-story-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
              {vbacIntro.heading}
            </h2>

            <div className="mt-4 space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft sm:text-lg">
              {vbacIntro.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Stacked assessment items with clear number badges and hover feedback */}
            <div className="mt-8 grid gap-3">
              {vbacIntro.cards.map((card, idx) => (
                <article key={card.title} data-service-motion-card className="group rounded-2xl border border-[var(--color-border)] bg-white/75 p-4 shadow-[0_10px_26px_-24px_rgba(65,40,30,0.4)] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta-deep hover:bg-ink hover:shadow-[0_18px_34px_-22px_rgba(36,26,23,0.5)] focus-within:border-terracotta-deep focus-within:bg-ink motion-reduce:transform-none motion-reduce:transition-none sm:p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-terracotta)_16%,white)] font-display text-xs font-semibold tabular-nums tracking-wider text-terracotta-deep transition-colors duration-300 group-hover:bg-paper group-hover:text-terracotta-deep group-focus-within:bg-paper group-focus-within:text-terracotta-deep motion-reduce:transition-none">
                      0{idx + 1}
                    </span>
                    <h3 style={{ fontSize: "1.125rem" }} className="font-semibold leading-snug text-ink transition-colors duration-300 group-hover:!text-[var(--color-paper)] group-focus-within:!text-[var(--color-paper)] motion-reduce:transition-none">{card.title}</h3>
                  </div>
                  <p className="mt-2 pl-12 text-sm leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 group-hover:!text-[var(--color-paper-dim)] group-focus-within:!text-[var(--color-paper-dim)] motion-reduce:transition-none">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </VbacReveal>
    </section>
  );
}
