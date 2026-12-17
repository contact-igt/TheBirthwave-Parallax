import { naturalBirthApproach } from "@/content/pages/natural-birth";
import { HeartHandshake, HeartPulse, PersonStanding, ShieldCheck, Wind } from "@/components/ui/lucide";
import { NaturalBirthImage } from "./natural-birth-image";
import { NaturalBirthReveal } from "./natural-birth-reveal";

const approachIcons = [PersonStanding, Wind, HeartHandshake, HeartPulse, ShieldCheck] as const;

function toSentenceCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function NaturalBirthApproach() {
  return (
    <section
      id="natural-birth-approach"
      aria-labelledby="natural-birth-approach-heading"
      className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper bg-[url('/images/natural-birth/natural-birth-approach-background-v1.png')] bg-cover bg-center section-pad"
    >
      <NaturalBirthReveal className="container-birthwave relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div className="order-2 lg:order-1 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <NaturalBirthImage imageKey="consultation" corner="tl" aspect="aspect-[4/5] sm:aspect-[4/4.9]" />
          </div>

          <div className="order-1 max-w-xl lg:order-2">
            <p className="eyebrow">{naturalBirthApproach.eyebrow}</p>
            <h2
              id="natural-birth-approach-heading"
              className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {naturalBirthApproach.heading}
            </h2>

            {naturalBirthApproach.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[52ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {paragraph}
              </p>
            ))}

            <div className="mt-8 flex flex-col">
              {naturalBirthApproach.elements.map((element, index) => {
                const Icon = approachIcons[index % approachIcons.length];

                return (
                <article key={element.title} className="group border-t border-[var(--color-border)] py-5 first:pt-4">
                  <div className="flex flex-col items-start gap-3 rounded-xl px-3 py-2 transition-[background-color,transform] duration-300 ease-out group-hover:translate-x-1 group-hover:bg-white/65 motion-reduce:transition-none sm:flex-row sm:gap-4">
                    <span aria-hidden="true" className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--color-terracotta)_10%,var(--color-paper))] text-terracotta-deep transition-[background-color,color,transform,box-shadow] duration-300 group-hover:scale-105 group-hover:bg-terracotta-deep group-hover:text-paper group-hover:shadow-[0_6px_16px_-8px_rgba(75,47,38,0.5)] motion-reduce:transition-none">
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg leading-[1.25] font-semibold tracking-[var(--tracking-tight)] text-ink transition-colors duration-300 group-hover:text-terracotta-deep sm:text-xl">
                        {toSentenceCase(element.title)}
                      </h3>
                      <p className="mt-2 text-sm leading-[var(--leading-relaxed)] text-ink-soft">{element.body}</p>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>

            <p className="mt-8 border-l-2 border-terracotta pl-4 text-base leading-[var(--leading-relaxed)] font-medium text-ink">
              {naturalBirthApproach.closing}
            </p>
          </div>
        </div>
      </NaturalBirthReveal>
    </section>
  );
}
