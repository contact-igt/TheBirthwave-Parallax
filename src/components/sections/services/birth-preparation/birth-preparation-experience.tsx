import { birthPrepExperience } from "@/content/birth-preparation-landing-content";
import { BirthPrepReveal } from "./birth-preparation-reveal";
import Image from "next/image";
import type { CSSProperties } from "react";

const EXPERIENCE_ILLUSTRATIONS = [
  "/images/services/birth-prep-understand-cutout.png",
  "/images/services/birth-prep-explore-cutout.png",
  "/images/services/birth-prep-practise-cutout.png",
  "/images/services/birth-prep-ask-cutout.png",
  "/images/services/birth-prep-together-cutout.png",
] as const;

/**
 * Section 05 — The Workshop Experience.
 * 5 interactive phases: Understand, Explore, Practise, Ask, Prepare Together.
 */
export function BirthPrepExperience() {
  return (
    <section id="birth-prep-experience" aria-labelledby="birth-prep-experience-heading" className="relative isolate overflow-hidden bg-paper section-pad border-t border-[var(--color-border)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/services/birth-prep-learning-experience-background-v1.png')] bg-cover bg-center" />
      <BirthPrepReveal mode="steps" className="container-birthwave">
        <p className="eyebrow" data-birth-prep-item style={{ "--birth-prep-index": 0 } as CSSProperties}>{birthPrepExperience.eyebrow}</p>
        <h2 id="birth-prep-experience-heading" data-birth-prep-item style={{ "--birth-prep-index": 1 } as CSSProperties} className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
          {birthPrepExperience.heading}
        </h2>

        <div data-birth-prep-item style={{ "--birth-prep-index": 2 } as CSSProperties} className="mt-6 space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
          {birthPrepExperience.intro.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {birthPrepExperience.steps.map((step, index) => (
            <article
              key={step.number}
              data-birth-prep-item
              data-service-motion-card
              style={{ "--birth-prep-index": index } as CSSProperties}
              className="group relative isolate flex flex-col overflow-hidden rounded-[1.35rem] border border-[#d9c8c1] bg-[#f0ddd7] shadow-[0_2px_5px_-2px_rgba(75,47,38,0.13)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:z-10 hover:-translate-y-1 hover:border-[#bd8b7b] hover:bg-[#f5e7e2] hover:shadow-[0_18px_34px_-18px_rgba(75,47,38,0.24)] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <span aria-hidden="true" className="absolute left-6 top-6 z-10 inline-flex size-12 items-center justify-center rounded-full bg-terracotta-deep font-body text-sm font-semibold tracking-wide text-white shadow-[0_8px_18px_-9px_rgba(75,47,38,0.7)] transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none">
                {step.number}
              </span>
              <div className="relative h-52 overflow-hidden bg-transparent sm:h-56">
                <Image
                  src={EXPERIENCE_ILLUSTRATIONS[index]}
                  alt=""
                  sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 33vw"
                  fill
                  className="object-contain px-12 pt-5 transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-[1.65rem] font-semibold leading-[1.12] tracking-[var(--tracking-tight)] text-ink transition-colors duration-300 group-hover:text-terracotta-deep sm:text-[1.8rem]">{step.title}</h3>
                <p className="mt-3 text-lg leading-[1.65] text-ink-soft">{step.body}</p>
              </div>
            </article>
          ))}
        </div>

        <p data-birth-prep-item style={{ "--birth-prep-index": 6 } as CSSProperties} className="mt-10 border-l-2 border-terracotta pl-4 text-base leading-[var(--leading-relaxed)] text-ink-soft">
          {birthPrepExperience.closing}
        </p>
      </BirthPrepReveal>
    </section>
  );
}
