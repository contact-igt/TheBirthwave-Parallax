import { Baby, HeartHandshake, RotateCcw, Signpost, Sparkles, UsersRound } from "@/components/ui/lucide";
import { birthPrepWhoFor } from "@/content/birth-preparation-landing-content";
import { BirthPrepReveal } from "./birth-preparation-reveal";
import { Button } from "@/components/ui/button";
import type { CSSProperties } from "react";

const audienceIcons = [
  { icon: Baby, surface: "bg-[#f8e8e1] text-[#ad7059]" },
  { icon: RotateCcw, surface: "bg-[#e9f0e5] text-[#668557]" },
  { icon: Signpost, surface: "bg-[#fbefde] text-[#af7b3e]" },
  { icon: UsersRound, surface: "bg-[#e5f0f4] text-[#527a8b]" },
  { icon: HeartHandshake, surface: "bg-[#f5e7f0] text-[#94647e]" },
  { icon: Sparkles, surface: "bg-[#f8ece0] text-[#ae704f]" },
] as const;

/**
 * Section 03 — Who Is This Workshop For? (Your Starting Point).
 * 6 relatable scenarios for first-time or experienced parents, partner involvement,
 * and breastfeeding/newborn preparation.
 */
export function BirthPrepWho() {
  return (
    <section id="birth-prep-who-for" aria-labelledby="birth-prep-who-for-heading" className="relative isolate overflow-hidden bg-paper py-14 lg:py-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/services/birth-prep-learning-background-v2.png')] bg-cover bg-center" />
      <BirthPrepReveal mode="cards" className="container-birthwave">
        <p className="eyebrow" data-birth-prep-item style={{ "--birth-prep-index": 0 } as CSSProperties}>{birthPrepWhoFor.eyebrow}</p>
        <h2 id="birth-prep-who-for-heading" data-birth-prep-item style={{ "--birth-prep-index": 1 } as CSSProperties} className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
          {birthPrepWhoFor.heading}
        </h2>
        <p data-birth-prep-item style={{ "--birth-prep-index": 2 } as CSSProperties} className="mt-5 text-base font-medium text-ink">{birthPrepWhoFor.intro}</p>

        <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5">
          {birthPrepWhoFor.items.map((item, index) => {
            const { icon: Icon, surface } = audienceIcons[index];

            return (
            <div
              key={item.title}
              data-birth-prep-item
              data-service-motion-card
              style={{ "--birth-prep-index": index } as CSSProperties}
              className="group relative flex min-h-[10.5rem] gap-5 overflow-hidden rounded-[1.5rem] border border-[color-mix(in_srgb,var(--color-terracotta)_20%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-paper)_94%,var(--birth-prep-rose-wash))] p-6 shadow-[0_10px_28px_-24px_rgba(75,47,38,0.5)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:border-terracotta/45 hover:bg-white/90 hover:shadow-[0_22px_38px_-22px_rgba(75,47,38,0.4)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7"
            >
              <span aria-hidden="true" className={`mt-0.5 flex size-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ease-out group-hover:scale-105 ${surface} motion-reduce:transform-none motion-reduce:transition-none`}>
                <Icon className="size-[1.35rem]" strokeWidth={1.7} />
              </span>
              <div className="pt-0.5">
                <h3 className="font-body text-[0.95rem] font-semibold leading-[1.28] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-terracotta-deep sm:text-base">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.65] text-ink-soft sm:text-base">{item.body}</p>
              </div>
            </div>
            );
          })}
        </div>

        <div data-birth-prep-item style={{ "--birth-prep-index": 6 } as CSSProperties} className="mt-8">
          <Button href={birthPrepWhoFor.cta.href} variant="primary">
            {birthPrepWhoFor.cta.label}
          </Button>
        </div>
      </BirthPrepReveal>
    </section>
  );
}
