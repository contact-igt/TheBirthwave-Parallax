import {
  CircleDashed, Footprints, HeartHandshake, MessageCircle, PersonStanding,
  Puzzle, Ruler, Scale, TrendingUp, type LucideIcon,
} from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { newbornGrowth } from "@/content/pages/newborn-pediatric-care";

const topicIcons: Partial<Record<string, LucideIcon>> = {
  Weight: Scale,
  "Length or Height": Ruler,
  "Head Circumference": CircleDashed,
  "Growth Patterns": TrendingUp,
  "Movement & Physical Skills": PersonStanding,
  "Communication & Language": MessageCircle,
  "Social & Emotional Development": HeartHandshake,
  "Learning & Exploration": Puzzle,
};

export function NewbornGrowth() {
  return (
    <section
      id="newborn-growth"
      aria-labelledby="newborn-growth-heading"
      className="relative isolate scroll-mt-[var(--header-height)] bg-[var(--newborn-sky-wash)] section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[url('/images/services/newborn-growth-background-v1.webp')] bg-cover bg-top-right opacity-45 [mask-image:linear-gradient(black_30%,transparent)] lg:h-[38rem] lg:opacity-70"
      />
      <div className="container-birthwave">
        <p className="eyebrow">{newbornGrowth.eyebrow}</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <h2 id="newborn-growth-heading" className="max-w-xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-balance text-ink">
            {newbornGrowth.heading}
          </h2>
          <div className="max-w-[54ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {newbornGrowth.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:mt-12 lg:gap-8">
          {newbornGrowth.groups.map(({ heading, topics }, index) => {
            const Icon = index === 0 ? Ruler : Footprints;
            return (
              <div key={heading} data-service-motion-card className="group grid min-w-0 grid-rows-[subgrid] row-span-2 gap-0 overflow-hidden rounded-tr-[2rem] rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] bg-paper shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:!border-terracotta-deep hover:!bg-terracotta-deep hover:shadow-[0_16px_32px_-22px_rgba(140,90,74,0.42)] motion-reduce:transform-none motion-reduce:transition-none [--growth-card-tint:var(--color-paper-dim)] even:[--growth-card-tint:var(--newborn-sky-wash)]">
                <h3 className="flex items-center gap-3 border-b border-[var(--color-border)] bg-[var(--growth-card-tint)] px-5 py-5 text-[clamp(1.375rem,1.15rem+0.8vw,1.875rem)]! leading-tight! text-ink transition-[background-color,color,border-color] duration-300 group-hover:border-paper/25 group-hover:!bg-transparent group-hover:!text-paper sm:gap-4 sm:px-7 motion-reduce:transition-none">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-terracotta-deep transition-colors duration-300 group-hover:bg-paper group-hover:text-terracotta-deep sm:size-12 motion-reduce:transition-none">
                    <Icon className="size-6" strokeWidth={1.85} />
                  </span>
                  <span className="min-w-0 text-pretty">{heading}</span>
                </h3>
                <dl className="grid content-start divide-y divide-[var(--color-border)] px-5 py-1 transition-[color] duration-300 group-hover:divide-paper/20 sm:px-7 motion-reduce:transition-none">
                  {topics.map(({ title, body }) => {
                    const TopicIcon = topicIcons[title] ?? Icon;
                    return (
                      <div key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 py-4">
                        <dt className="col-span-2 grid grid-cols-subgrid items-center text-[clamp(1.1875rem,1.08rem+0.4vw,1.375rem)] leading-tight font-semibold text-ink transition-colors duration-300 group-hover:!text-paper sm:size-10 motion-reduce:transition-none">
                          <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-[var(--growth-card-tint)] text-terracotta-deep transition-colors duration-300 group-hover:bg-paper group-hover:text-terracotta-deep sm:size-10 motion-reduce:transition-none">
                            <TopicIcon className="size-5" strokeWidth={1.85} />
                          </span>
                          <span>{title}</span>
                        </dt>
                        <dd className="col-start-2 text-[clamp(1.0625rem,1rem+0.23vw,1.1875rem)] leading-[1.6] text-ink-soft transition-colors duration-300 group-hover:!text-paper-dim motion-reduce:transition-none">{body}</dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-tr-[2rem] rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] border-l-4 border-l-terracotta-deep bg-paper px-5 py-6 shadow-sm sm:px-8 lg:mt-10">
          <div className="max-w-2xl">
            <h3 className="text-xl! leading-tight! text-balance text-ink sm:text-2xl!">{newbornGrowth.concernsHeading}</h3>
            <div className="mt-3 space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {newbornGrowth.concernsParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <div className="mt-5 flex flex-col items-start gap-4 border-t border-[var(--color-border)] pt-5 xl:flex-row xl:items-end xl:justify-between xl:gap-8">
            <p className="w-full max-w-2xl rounded-xs bg-paper-dim px-4 py-3 text-base font-semibold leading-[var(--leading-relaxed)] text-ink">
              {newbornGrowth.note}
            </p>
            <Button href={newbornGrowth.cta.href} className="max-w-full text-left sm:text-center xl:shrink-0">{newbornGrowth.cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
