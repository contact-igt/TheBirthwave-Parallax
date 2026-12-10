import Image from "next/image";
import { CalendarCheck, Check, FileText, Heart, Stethoscope, TrendingUp } from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { newbornFirstConsultation as visit } from "@/content/pages/newborn-pediatric-care";

const stepIcons = [FileText, TrendingUp, Stethoscope, CalendarCheck];

export function NewbornFirstConsultation() {
  return (
    <section
      id="newborn-first-consultation"
      aria-labelledby="newborn-first-consultation-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-linear-to-br from-paper via-paper to-paper-dim section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[url('/images/services/newborn-first-consultation-decor-v1.webp')] bg-cover bg-top-right opacity-45 [mask-image:linear-gradient(black_25%,transparent)] lg:h-[42rem] lg:opacity-65"
      />
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <p className="eyebrow">{visit.eyebrow}</p>
            <h2 id="newborn-first-consultation-heading" className="mt-4 max-w-2xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
              {visit.heading}
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{visit.intro}</p>
          </div>
          <figure className="relative isolate aspect-[2/1] overflow-hidden rounded-tl-panel rounded-tr-md rounded-br-panel rounded-bl-panel bg-paper-dim">
            <Image src="/images/services/service2.jpg" alt="A BirthWave clinician presenting newborn care guidance during a workshop." fill sizes="(max-width: 1023px) 92vw, 46vw" className="object-cover object-[50%_54%]" />
          </figure>
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <ol role="list" className="list-none">
            {visit.steps.map(({ title, body }, index) => {
              const Icon = stepIcons[index] ?? FileText;
              return (
                <li key={title} className="group relative grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 pb-3 last:pb-0 sm:grid-cols-[2.5rem_minmax(0,1fr)]">
                  <span aria-hidden="true" className="absolute top-8 -bottom-8 left-4 border-l border-terracotta group-last:hidden sm:left-5" />
                  <span aria-hidden="true" className="relative mt-4 grid size-8 place-items-center rounded-full bg-terracotta-deep text-xs font-semibold text-paper sm:mt-3 sm:size-10 sm:text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="group flex flex-col items-start gap-3 rounded-md border border-[var(--color-border)] bg-paper p-4 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta/55 hover:bg-paper-dim hover:shadow-[0_14px_30px_-24px_rgba(140,90,74,0.28)] sm:flex-row sm:gap-4 sm:p-5 motion-reduce:transform-none motion-reduce:transition-none">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-paper-dim text-terracotta-deep transition-[transform,background-color,color,box-shadow] duration-300 group-hover:scale-110 group-hover:bg-terracotta-deep group-hover:text-paper group-hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-terracotta)_18%,transparent)] sm:size-12 motion-reduce:transition-none motion-reduce:group-hover:transform-none">
                      <Icon className="size-5 sm:size-6" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg! leading-tight! text-ink">{title}</h3>
                      <p className="mt-2 text-base leading-relaxed text-ink-soft">{body}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="rounded-tr-panel rounded-tl-md rounded-br-md rounded-bl-panel border border-[var(--color-border)] bg-paper-dim p-5 sm:p-7">
            <h3 className="text-2xl! leading-tight! text-ink">{visit.checklistHeading}</h3>
            <div className="mt-5 grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.52fr)]">
              <ul role="list" className="list-none space-y-3 text-base leading-relaxed text-ink-soft">
                {visit.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-terracotta-deep text-paper"><Check className="size-3.5" /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="relative isolate mx-auto aspect-[3/4] w-full max-w-52">
                <Image src="/images/services/newborn-first-visit-teddy-v2.webp" alt="" fill sizes="208px" className="object-contain drop-shadow-sm" />
              </div>
            </div>
            <p className="mt-5 border-t border-[var(--color-border)] pt-4 text-base font-semibold leading-relaxed text-ink">{visit.checklistNote}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 rounded-md border border-[var(--color-border)] bg-paper-dim p-5 sm:p-7 xl:flex-row xl:items-center xl:gap-6">
          <Heart aria-hidden="true" className="size-8 shrink-0 text-terracotta-deep" strokeWidth={1.75} />
          <div className="min-w-0 flex-1 xl:border-l xl:border-terracotta xl:pl-6">
            <h3 className="text-xl! leading-tight! text-ink">{visit.otherHospitalHeading}</h3>
            <div className="mt-2 space-y-2 text-base leading-relaxed text-ink-soft">
              {visit.otherHospitalParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <Button href={visit.cta.href} className="max-w-full rounded-full! bg-terracotta-deep! text-paper! hover:bg-ink! xl:shrink-0">{visit.cta.label}</Button>
        </div>
      </div>
    </section>
  );
}
