import Image from "next/image";
import { Button } from "@/components/ui/button";
import { childhoodHealthConcerns } from "@/content/pages/newborn-pediatric-care";
import { ChildhoodHealthCarousel } from "./childhood-health-carousel";

export function ChildhoodHealthConcerns() {
  return (
    <section
      id="childhood-health-concerns"
      aria-labelledby="childhood-health-concerns-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-[var(--newborn-sky-wash)] section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[url('/images/services/newborn-health-concerns-decor-v1.webp')] bg-cover bg-top-right opacity-45 [mask-image:linear-gradient(black_25%,transparent)] lg:h-[42rem] lg:opacity-65"
      />
      <div className="container-birthwave">
        <p className="eyebrow">{childhoodHealthConcerns.eyebrow}</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <h2 id="childhood-health-concerns-heading" className="text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {childhoodHealthConcerns.heading}
          </h2>
          <div className="max-w-[52ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {childhoodHealthConcerns.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <ChildhoodHealthCarousel titles={childhoodHealthConcerns.topics.map((topic) => topic.title)}>
          {childhoodHealthConcerns.topics.map((topic, index) => (
            <article key={topic.title} className="group min-w-0 overflow-hidden rounded-md border border-[var(--color-border)] bg-paper shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta/55 hover:bg-paper-dim hover:shadow-[0_14px_30px_-24px_rgba(140,90,74,0.28)] motion-reduce:transform-none motion-reduce:transition-none">
              <div className="relative aspect-[2/1] border-b border-[var(--color-border)] bg-paper-dim">
                <Image
                  src={`/images/services/childhood-concern-${index + 1}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, 92vw"
                  className="object-cover transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                />
              </div>
              <div className="p-5 transition-colors duration-300 group-hover:bg-paper-dim sm:p-6 motion-reduce:transition-none">
                <h3 className="text-[clamp(1.25rem,1.1rem+0.45vw,1.625rem)]! leading-tight! font-semibold text-ink">{topic.title}</h3>
                <div className="mt-3 max-w-[60ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                  {topic.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                {"urgentNote" in topic && (
                  <p className="mt-4 border-l-2 border-terracotta bg-paper-dim px-4 py-3 text-base leading-[var(--leading-relaxed)] text-ink">
                    <strong>{topic.urgentNote}</strong>
                  </p>
                )}
              </div>
            </article>
          ))}
        </ChildhoodHealthCarousel>

        <div className="mt-8 flex flex-col items-start gap-6 rounded-md border border-[var(--color-border)] border-l-4 border-l-terracotta-deep bg-paper px-5 py-6 sm:px-7 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-xl! font-semibold text-ink sm:text-2xl!">{childhoodHealthConcerns.closingHeading}</h3>
            <p className="mt-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">{childhoodHealthConcerns.closingBody}</p>
          </div>
          <Button href={childhoodHealthConcerns.cta.href} className="max-w-full xl:shrink-0">
            {childhoodHealthConcerns.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
