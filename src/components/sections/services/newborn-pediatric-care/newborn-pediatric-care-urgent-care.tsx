import { CircleAlert, Clock, TriangleAlert } from "@/components/ui/lucide";
import { newbornUrgentCare } from "@/content/pages/newborn-pediatric-care";

export function NewbornUrgentCare() {
  const care = newbornUrgentCare;

  return (
    <section
      id="newborn-urgent-care"
      aria-labelledby="newborn-urgent-care-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-paper-dim section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[url('/images/services/newborn-urgent-care-decor-v1.webp')] bg-cover bg-top-right opacity-50 [mask-image:linear-gradient(black_20%,transparent)] lg:h-[39rem] lg:opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 rotate-180 bg-[url('/images/services/newborn-urgent-care-decor-v1.webp')] bg-cover bg-top-right opacity-50 [mask-image:linear-gradient(black_25%,transparent)] sm:h-96 lg:opacity-65"
      />
      <div className="container-birthwave">
        <p className="eyebrow">{care.eyebrow}</p>
        <h2 id="newborn-urgent-care-heading" className="mt-4 max-w-3xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
          {care.heading}
        </h2>
        <p className="mt-5 max-w-[62ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{care.intro}</p>

        <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-8">
          <div className="group overflow-hidden rounded-md border border-terracotta-deep bg-paper transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta-deep hover:bg-paper-dim hover:shadow-[0_16px_32px_-24px_rgba(140,90,74,0.28)] lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-0 motion-reduce:transform-none motion-reduce:transition-none">
            <h3 className="flex items-center gap-3 border-b border-terracotta-deep bg-paper-dim px-5 py-4 text-[clamp(1.25rem,1.1rem+0.6vw,1.75rem)]! leading-tight! text-ink transition-colors duration-300 group-hover:border-terracotta-deep sm:px-7 motion-reduce:transition-none">
              <CircleAlert aria-hidden="true" className="size-6 shrink-0 text-terracotta-deep sm:size-7" />
              <span>{care.immediateHeading}</span>
            </h3>
            <ul className="list-disc space-y-3 py-5 pr-5 pl-9 text-base leading-[var(--leading-relaxed)] text-ink marker:text-terracotta-deep sm:pr-7 sm:pl-11">
              {care.immediateSigns.map((sign) => <li key={sign}>{sign}</li>)}
            </ul>
          </div>

          <div className="group overflow-hidden rounded-md border border-terracotta-deep bg-paper transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta-deep hover:bg-paper-dim hover:shadow-[0_14px_30px_-24px_rgba(140,90,74,0.26)] lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-0 motion-reduce:transform-none motion-reduce:transition-none">
            <h3 className="flex items-center gap-3 border-b border-terracotta-deep bg-[var(--newborn-sky-wash)] px-5 py-4 text-[clamp(1.25rem,1.1rem+0.6vw,1.75rem)]! leading-tight! text-ink transition-colors duration-300 group-hover:border-terracotta-deep group-hover:bg-paper-dim sm:px-7 motion-reduce:transition-none">
              <Clock aria-hidden="true" className="size-6 shrink-0 text-terracotta-deep sm:size-7" />
              <span>{care.promptHeading}</span>
            </h3>
            <ul className="list-disc space-y-3 py-5 pr-5 pl-9 text-base leading-[var(--leading-relaxed)] text-ink marker:text-terracotta-deep sm:pr-7 sm:pl-11">
              {care.promptSigns.map((sign) => <li key={sign}>{sign}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-md border border-terracotta-deep bg-paper p-4 sm:gap-4 sm:p-6 lg:mt-8">
          <TriangleAlert aria-hidden="true" className="mt-1 size-6 shrink-0 text-terracotta-deep sm:size-7" />
          <div>
            <p className="max-w-none text-lg leading-[var(--leading-relaxed)] text-ink"><strong>{care.emergencyInstruction}</strong></p>
            <p className="mt-2 max-w-none text-base leading-[var(--leading-relaxed)] text-ink-soft">{care.contactNote}</p>
          </div>
        </div>

        <p className="mt-5 text-base leading-[var(--leading-relaxed)] text-ink-soft">{care.note}</p>
      </div>
    </section>
  );
}
