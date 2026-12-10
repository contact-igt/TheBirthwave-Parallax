import Image from "next/image";
import { Button } from "@/components/ui/button";
import { newbornFeeding } from "@/content/pages/newborn-pediatric-care";

export function NewbornFeeding() {
  return (
    <section
      id="newborn-feeding"
      aria-labelledby="newborn-feeding-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-paper section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[url('/images/services/newborn-feeding-background-v1.webp')] bg-cover bg-top-right opacity-55 [mask-image:linear-gradient(black_25%,transparent)]"
      />
      <div className="container-birthwave">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10">
          <div className="flex min-w-0 flex-col">
            <p className="eyebrow">{newbornFeeding.eyebrow}</p>
            <h2 id="newborn-feeding-heading" className="mt-4 max-w-xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-balance text-ink">
              {newbornFeeding.heading}
            </h2>
            <div className="mt-5 max-w-[52ch] space-y-4 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {newbornFeeding.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <figure className="relative mt-7 aspect-[16/10] max-h-96 w-full overflow-hidden rounded-tl-[2rem] rounded-tr-md rounded-br-md rounded-bl-md bg-paper-dim lg:aspect-auto lg:min-h-64 lg:max-h-none lg:flex-1">
              <Image
                src="/images/services/newborn-feeding-essentials-v1.webp"
                alt="A baby bowl, spoon, bib and folded muslin on a wooden table."
                fill
                sizes="(max-width: 1023px) 92vw, 38vw"
                className="object-cover object-[50%_67%]"
              />
            </figure>
          </div>

          <ol role="list" className="list-none divide-y divide-[var(--color-border)] rounded-tr-[2rem] rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] bg-linear-to-br from-paper via-paper to-paper-dim px-2 shadow-sm sm:px-4">
            {newbornFeeding.topics.map(({ title, paragraphs }, index) => (
              <li key={title} className="group grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl px-2 py-5 transition-colors duration-200 hover:bg-paper-dim/70 sm:gap-4 sm:px-2.5 motion-reduce:transition-none">
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-paper-dim text-sm font-semibold tabular-nums text-terracotta-deep transition-[background-color,transform] duration-200 group-hover:scale-105 group-hover:bg-paper sm:size-9 motion-reduce:transition-none motion-reduce:group-hover:transform-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[clamp(1.125rem,1rem+0.45vw,1.5rem)]! leading-tight! font-semibold text-ink">{title}</h3>
                  <div className="mt-2 max-w-[62ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                    {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-col items-start gap-6 rounded-tr-[2rem] rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] border-l-4 border-l-terracotta-deep bg-paper-dim px-5 py-7 sm:px-8 lg:mt-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-xl! font-semibold text-balance text-ink sm:text-2xl!">{newbornFeeding.closingHeading}</h3>
            <p className="mt-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">{newbornFeeding.closingBody}</p>
          </div>
          <Button href={newbornFeeding.cta.href} className="lg:shrink-0">
            {newbornFeeding.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
