import Image from "next/image";
import { Baby, Bath, Bed, Clock, Heart, HeartHandshake, HeartPulse, MessageCircle } from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { newbornEverydayCare as care } from "@/content/pages/newborn-pediatric-care";

const topicIcons = [Baby, MessageCircle, Bath, Clock, HeartPulse, HeartHandshake];

export function NewbornEverydayCare() {
  return (
    <section
      id="newborn-everyday-care"
      aria-labelledby="newborn-everyday-care-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-linear-to-br from-paper-dim via-paper to-paper section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[url('/images/services/newborn-everyday-decor-v1.webp')] bg-cover bg-top-right opacity-45 [mask-image:linear-gradient(black_25%,transparent)] lg:h-[42rem] lg:opacity-65"
      />
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <p className="eyebrow">{care.eyebrow}</p>
            <h2 id="newborn-everyday-care-heading" className="mt-4 max-w-xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-balance text-ink">
              {care.heading}
            </h2>
            <div className="mt-5 max-w-[56ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {care.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <Button href="#newborn-everyday-topics" className="mt-6 rounded-full">Explore Our Care</Button>
          </div>
          <figure className="overflow-hidden rounded-tl-panel rounded-tr-md rounded-br-panel rounded-bl-md bg-paper-dim p-2 sm:p-3">
            <div className="relative aspect-[5/3] overflow-hidden rounded-[inherit]">
              <Image
                src="/images/services/newborn-everyday-care-v1.webp"
                alt="Illustration of a father holding his newborn beside a window at home."
                fill
                sizes="(max-width: 1023px) 92vw, 46vw"
                className="object-cover object-center"
              />
            </div>
          </figure>
        </div>

        <div id="newborn-everyday-topics" className="mt-8 scroll-mt-[calc(var(--header-height)+1rem)] rounded-md border border-[var(--color-border)] bg-[var(--newborn-sky-wash)] p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-terracotta-deep">
              <Bed className="size-6" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <h3 className="text-xl! leading-tight! text-ink">{care.safeSleep.title}</h3>
              <div className="mt-2 space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {care.safeSleep.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {care.topics.map(({ title, paragraphs }, index) => {
            const Icon = topicIcons[index] ?? Baby;
            return (
              <article key={title} className="group min-w-0 overflow-hidden rounded-tr-[2rem] rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] bg-paper shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:!border-terracotta/70 hover:!bg-[color-mix(in_srgb,var(--color-paper-dim)_72%,var(--color-paper))] hover:shadow-[0_18px_34px_-22px_rgba(140,90,74,0.3)] motion-reduce:transform-none motion-reduce:transition-none [--everyday-card-tint:var(--color-paper-dim)] even:[--everyday-card-tint:var(--newborn-sky-wash)]">
                <h3 className="flex min-h-20 items-center gap-3 border-b border-[var(--color-border)] bg-[var(--everyday-card-tint)] px-5 py-4 text-[clamp(1.1875rem,1.05rem+0.4vw,1.5rem)]! leading-tight! text-ink transition-[background-color,border-color] duration-300 group-hover:border-terracotta/25 group-hover:bg-paper-dim motion-reduce:transition-none">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-terracotta-deep transition-[transform,box-shadow] duration-300 group-hover:scale-110 group-hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-terracotta)_16%,transparent)] motion-reduce:transition-none motion-reduce:group-hover:transform-none">
                    <Icon className="size-6" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0 text-pretty">{title}</span>
                </h3>
                <div className="space-y-2 px-5 py-4 text-base leading-[1.6] text-ink-soft sm:pb-5">
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-md border border-[var(--color-border)] bg-paper-dim p-5 sm:px-7">
          <Heart aria-hidden="true" className="size-7 shrink-0 text-terracotta-deep" strokeWidth={1.75} />
          <p className="min-w-0 flex-1 basis-48 text-base font-semibold leading-[var(--leading-relaxed)] text-ink">{care.note}</p>
          <Button
            href="#enquiry"
            className="w-full max-w-full rounded-full! bg-terracotta-deep! text-center text-paper! shadow-sm hover:bg-ink! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta-deep sm:w-auto"
          >
            Talk to Our Paediatricians
          </Button>
        </div>
      </div>
    </section>
  );
}
