import { naturalBirthSupport } from "@/content/pages/natural-birth";
import { NaturalBirthImage } from "./natural-birth-image";
import { NaturalBirthReveal } from "./natural-birth-reveal";
import { Button } from "@/components/ui/button";
import { HeartHandshake, PersonStanding, Route, Timer } from "@/components/ui/lucide";

const stepIcons = [Timer, PersonStanding, HeartHandshake, Route];

function toSentenceCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/**
 * Section 04 — Preparing During Pregnancy.
 */
export function NaturalBirthSupport() {
  return (
    <section id="natural-birth-support" aria-labelledby="natural-birth-support-heading" className="relative isolate overflow-hidden bg-paper bg-[url('/images/natural-birth/natural-birth-support-background-v1.png')] bg-cover bg-center section-pad">
      <NaturalBirthReveal className="container-birthwave grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <NaturalBirthImage imageKey="preparation" corner="tl" aspect="aspect-[4/5] sm:aspect-[4/4.9]" />

        <div className="max-w-xl">
          <p className="eyebrow">{naturalBirthSupport.eyebrow}</p>
          <h2
            id="natural-birth-support-heading"
            className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {naturalBirthSupport.heading}
          </h2>
          {naturalBirthSupport.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-[52ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {paragraph}
            </p>
          ))}

          <ol className="relative mt-8 grid gap-3">
            {naturalBirthSupport.steps.map((step, index) => {
              const Icon = stepIcons[index];
              return (
                <li key={step.number} className="relative grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-3 sm:gap-5">
                  {index < naturalBirthSupport.steps.length - 1 ? (
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-[-2.25rem] left-6 top-6 w-px -translate-x-1/2 bg-[#dcb8a8]" />
                  ) : null}
                  <span className="relative z-10 flex size-12 items-center justify-center self-start rounded-full border border-[#dcb8a8] bg-[#f7e9e2] font-display text-sm font-semibold leading-none text-terracotta-deep">
                    {step.number}
                  </span>
                  <div className="group min-w-0 rounded-2xl border border-[#ead9d1] bg-white/75 px-4 py-4 shadow-[0_10px_30px_rgba(75,45,35,0.04)] transition-[transform,border-color,background,box-shadow] duration-300 ease-out motion-reduce:transition-none hover:-translate-y-1 hover:border-[#8c5a4a] hover:bg-[linear-gradient(145deg,#34231e,#241a17)] hover:shadow-[0_20px_40px_-18px_rgba(36,26,23,0.48)] sm:px-5">
                    <div className="flex items-center justify-start gap-3 text-left">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--color-terracotta)_12%,var(--color-paper))] text-terracotta-deep transition-[transform,background-color,color,box-shadow] duration-300 group-hover:scale-105 group-hover:bg-white/10 group-hover:text-[#f1c1ad] group-hover:shadow-[0_0_0_4px_rgba(202,149,133,0.1)] motion-reduce:transition-none">
                        <Icon aria-hidden="true" className="size-[1.125rem] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none" strokeWidth={1.8} />
                      </span>
                      <h3 className="min-w-0 text-left text-card-title font-display leading-[1.35] font-semibold tracking-[var(--tracking-tight)] text-ink transition-colors duration-300 group-hover:!text-paper">{toSentenceCase(step.title)}</h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 group-hover:text-paper/75">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-8">
            <Button href={naturalBirthSupport.cta.href} variant="primary">
              {naturalBirthSupport.cta.label.replace(/\s*↗$/, "")}
            </Button>
          </div>
        </div>
      </NaturalBirthReveal>
    </section>
  );
}
