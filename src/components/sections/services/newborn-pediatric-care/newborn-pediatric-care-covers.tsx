import { newbornCovers } from "@/content/pages/newborn-pediatric-care";

export function NewbornCovers() {
  return (
    <section
      id="what-we-cover"
      aria-labelledby="newborn-covers-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-[var(--newborn-sky-wash)] section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[url('/images/services/paediatric-care-areas-background-v1.webp')] bg-cover bg-top-right opacity-45 [mask-image:linear-gradient(black_35%,transparent)] sm:h-[36rem]"
      />
      <div className="container-birthwave">
        <p className="eyebrow">{newbornCovers.eyebrow}</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <h2 id="newborn-covers-heading" className="max-w-xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-balance text-ink">
            {newbornCovers.heading}
          </h2>
          <div className="max-w-[52ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {newbornCovers.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <ol role="list" className="mt-9 grid list-none gap-4 md:grid-cols-2 lg:mt-12 lg:gap-5">
          {newbornCovers.areas.map((area, index) => (
            <li key={area.title} data-service-motion-card className="group min-w-0 rounded-tr-[2rem] rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] bg-paper p-5 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:!border-terracotta-deep hover:!bg-terracotta-deep hover:shadow-[0_16px_32px_-22px_rgba(140,90,74,0.42)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6 lg:p-7">
                <div className="flex items-start gap-3 border-b border-[var(--color-border)] pb-3 transition-colors duration-300 group-hover:border-paper/25 sm:items-center motion-reduce:transition-none">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-dim font-body text-sm font-semibold tabular-nums text-terracotta-deep transition-colors duration-300 group-hover:bg-paper group-hover:text-terracotta-deep motion-reduce:transition-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="min-w-0 text-[clamp(1.125rem,1rem+0.45vw,1.5rem)]! leading-tight! font-semibold text-ink transition-colors duration-300 group-hover:!text-paper motion-reduce:transition-none">
                  {area.title}
                </h3>
              </div>
              <div className="mt-3 max-w-[60ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 group-hover:!text-paper-dim motion-reduce:transition-none">
                {area.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs border border-[var(--color-border)] border-l-4 border-l-terracotta-deep bg-paper px-5 py-5 text-base font-semibold leading-[var(--leading-relaxed)] text-ink sm:px-8">
          {newbornCovers.note}
        </p>
      </div>
    </section>
  );
}
