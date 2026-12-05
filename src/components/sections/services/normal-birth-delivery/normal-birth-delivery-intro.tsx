import { Baby, HeartHandshake, Leaf, MessageCircle } from "@/components/ui/lucide";
import { normalBirthIntro } from "@/content/normal-birth-delivery-landing-content";
import { NormalBirthImage } from "./normal-birth-delivery-image";
import { NormalBirthReveal } from "./normal-birth-delivery-reveal";

const terminologyIcons: Record<string, typeof Baby> = {
  "Vaginal Birth": Baby,
  "Normal Delivery": MessageCircle,
  "Natural Birth": Leaf,
  "What matters most?": HeartHandshake,
};

export function NormalBirthIntro() {
  return (
    <section id="nbd-understand" aria-labelledby="nbd-understand-heading" className="relative isolate bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/services/normal-birth-terminology-background-v1.webp')] bg-bottom-left bg-no-repeat bg-size-[auto_65%] opacity-40 lg:bg-size-[100%_auto] lg:opacity-75"
      />
      <NormalBirthReveal className="container-birthwave">
        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="min-w-0">
            <p className="eyebrow">{normalBirthIntro.eyebrow}</p>
            <h2 id="nbd-understand-heading" className="mt-4 max-w-xl text-balance text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
              {normalBirthIntro.heading}
            </h2>

            {normalBirthIntro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[52ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {paragraph}
              </p>
            ))}

            <NormalBirthImage imageKey="consultation" corner="tl" aspect="aspect-[4/3]" className="mt-7" />
          </div>

          <div className="min-w-0 rounded-[1.75rem] border border-[var(--color-border)] bg-paper px-5 shadow-sm sm:px-8">
            <div className="divide-y divide-[var(--color-border)]">
              {normalBirthIntro.points.map((point) => {
                const Icon = terminologyIcons[point.title] ?? MessageCircle;
                return (
                  <div key={point.title} className="py-5 sm:py-6">
                    <h3 className="flex items-center gap-3 text-lg font-semibold text-ink sm:gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-terracotta)_20%,transparent)] text-[var(--color-terracotta-deep)] sm:size-12">
                        <Icon aria-hidden="true" className="size-5 sm:size-6" />
                      </span>
                      {point.title}
                    </h3>
                    {point.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="mt-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
            <p className="mb-5 rounded-xl bg-paper-dim px-4 py-4 text-base leading-[var(--leading-relaxed)] text-ink sm:mb-7">
              <strong>{normalBirthIntro.closingStatement}</strong>
            </p>
          </div>
        </div>
      </NormalBirthReveal>
    </section>
  );
}
