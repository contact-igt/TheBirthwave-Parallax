import { ClipboardCheck, ClipboardList, Droplets, HeartHandshake, Scale, Stethoscope, Sun } from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { newbornHealthChecks as checks } from "@/content/pages/newborn-pediatric-care";

const topicIcons = [ClipboardList, Scale, Sun, Droplets, Stethoscope, ClipboardCheck];

export function NewbornHealthChecks() {
  return (
    <section
      id="newborn-questions"
      aria-labelledby="newborn-checks-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-paper section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[url('/images/services/newborn-health-checks-background-v1.webp')] bg-cover bg-top-right opacity-40 [mask-image:linear-gradient(black_28%,transparent)] lg:h-[36rem] lg:opacity-65"
      />
      <div className="container-birthwave">
        <div className="grid items-end gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="eyebrow">{checks.eyebrow}</p>
            <h2 id="newborn-checks-heading" className="mt-4 max-w-xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-balance text-ink">
              {checks.heading}
            </h2>
          </div>
          <div className="max-w-[56ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {checks.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-7 lg:mt-12">
          <h3 className="max-w-[40ch] text-[clamp(1.375rem,1.15rem+0.75vw,1.875rem)]! text-ink">{checks.reviewHeading}</h3>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {checks.topics.map(({ title, body }, index) => {
              const Icon = topicIcons[index] ?? ClipboardList;
              return (
                <div key={title} data-service-motion-card className="group min-w-0 overflow-hidden rounded-tr-[2rem] rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] bg-paper shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:!border-terracotta/55 hover:!bg-[color-mix(in_srgb,var(--color-paper-dim)_62%,var(--color-paper))] hover:shadow-[0_14px_30px_-24px_rgba(140,90,74,0.28)] motion-reduce:transform-none motion-reduce:transition-none [--check-card-tint:var(--color-paper-dim)] even:[--check-card-tint:var(--newborn-sky-wash)]">
                  <dt className="flex items-center gap-3.5 border-b border-[var(--color-border)] bg-[var(--check-card-tint)] px-5 py-4 font-display text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-tight font-semibold text-ink transition-colors duration-300 group-hover:border-terracotta/20 sm:px-6 motion-reduce:transition-none">
                    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-border)] bg-paper text-terracotta-deep transition-[background-color,color] duration-300 group-hover:bg-white group-hover:text-terracotta-deep motion-reduce:transition-none">
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    {title}
                  </dt>
                  <dd className="max-w-[50ch] px-5 pt-4 pb-5 text-base leading-[var(--leading-relaxed)] text-ink-soft sm:px-6 sm:pb-6">{body}</dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div className="mt-6 grid gap-4 lg:mt-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-5">
          <div className="rounded-md border border-[var(--color-border)] bg-[var(--newborn-sky-wash)] p-5 sm:p-7">
            <h3 className="flex items-start gap-3 text-xl! text-ink">
              <HeartHandshake aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-terracotta-deep" />
              {checks.prematureHeading}
            </h3>
            <div className="mt-3 space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {checks.prematureParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <div className="rounded-tr-[2rem] rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] border-l-4 border-l-terracotta-deep bg-paper-dim p-5 sm:p-7">
            <h3 className="max-w-lg text-xl! text-balance text-ink sm:text-2xl!">{checks.closingHeading}</h3>
            <p className="mt-3 max-w-[52ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{checks.closingBody}</p>
            <Button href={checks.cta.href} className="mt-5">{checks.cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
