import { naturalBirthPreferences } from "@/content/pages/natural-birth";
import { HeartHandshake, HeartPulse, MessageCircle, PersonStanding, ShieldCheck } from "@/components/ui/lucide";
import { NaturalBirthImage } from "./natural-birth-image";
import { NaturalBirthReveal } from "./natural-birth-reveal";
import { Button } from "@/components/ui/button";

const preferenceIcons = [PersonStanding, HeartHandshake, HeartPulse, MessageCircle, ShieldCheck] as const;

function toSentenceCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function NaturalBirthPreferences() {
  return (
    <section id="natural-birth-preferences" aria-labelledby="natural-birth-preferences-heading" className="relative isolate overflow-hidden bg-paper bg-[url('/images/natural-birth/natural-birth-preferences-background-v1.png')] bg-cover bg-center section-pad">
      <NaturalBirthReveal className="container-birthwave relative z-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="max-w-xl">
          <p className="eyebrow">{naturalBirthPreferences.eyebrow}</p>
          <h2
            id="natural-birth-preferences-heading"
            className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {naturalBirthPreferences.heading}
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{naturalBirthPreferences.intro}</p>

          <div className="mt-8 flex flex-col">
            {naturalBirthPreferences.themes.map((theme, index) => {
              const Icon = preferenceIcons[index % preferenceIcons.length];

              return (
                <article key={theme.title} className="group border-t border-[var(--color-border)] py-5">
                  <div className="flex items-start gap-4 rounded-xl px-3 py-2 transition-[background-color,transform] duration-300 ease-out group-hover:translate-x-1 group-hover:bg-white/65 motion-reduce:transition-none">
                    <span aria-hidden="true" className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--color-terracotta)_10%,var(--color-paper))] text-terracotta-deep transition-[background-color,color,transform,box-shadow] duration-300 group-hover:scale-105 group-hover:bg-terracotta-deep group-hover:text-paper group-hover:shadow-[0_6px_16px_-8px_rgba(75,47,38,0.5)] motion-reduce:transition-none">
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg leading-[1.25] font-semibold tracking-[var(--tracking-tight)] text-ink transition-colors duration-300 group-hover:text-terracotta-deep sm:text-xl">
                        {toSentenceCase(theme.title)}
                      </h3>
                      <p className="mt-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">{theme.body}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 border-l-2 border-terracotta pl-4 text-base leading-[var(--leading-relaxed)] font-medium text-ink">
            {naturalBirthPreferences.closing}
          </p>

          <div className="mt-8">
            <Button href={naturalBirthPreferences.cta.href} variant="primary">
              {naturalBirthPreferences.cta.label.replace(/\s*↗$/, "")}
            </Button>
          </div>
        </div>

        <NaturalBirthImage imageKey="preferences" corner="br" aspect="aspect-[4/3]" />
      </NaturalBirthReveal>
    </section>
  );
}
