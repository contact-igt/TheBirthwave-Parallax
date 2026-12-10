import { CalendarDays, Cross, FileText, Footprints, HeartPulse, Hospital, Stethoscope, Users } from "@/components/ui/lucide";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { normalBirthDeliveryPlan } from "@/content/normal-birth-delivery-landing-content";

const detailIcons = [Hospital, Stethoscope, Cross, HeartPulse, Users, FileText, CalendarDays] as const;

export function NormalBirthDeliveryPlan() {
  const { eyebrow, heading, paragraphs, detailsHeading, details, closing, cta } = normalBirthDeliveryPlan;

  return (
    <section id="nbd-delivery-plan" aria-labelledby="nbd-delivery-plan-heading" className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[38rem] bg-[url('/images/services/normal-birth-plan-background-v1.webp')] bg-top-right bg-no-repeat bg-size-[auto_38rem] opacity-30 mask-[linear-gradient(to_bottom,black_45%,transparent)] lg:max-h-[64rem] lg:bg-size-[100%_auto] lg:opacity-60"
      />
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:px-8">
          <div className="relative z-10 min-w-0">
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="nbd-delivery-plan-heading" className="mt-4 max-w-3xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">{heading}</h2>
            <div className="mt-5 max-w-[65ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <figure className="relative isolate ms-3 before:absolute before:inset-0 before:-z-10 lg:before:-inset-x-4 lg:before:-rotate-12 before:rounded-[56%_28%_52%_32%] before:bg-terracotta/15">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
              <Image src="/images/clinic/postpartum-consultation.webp" alt="A BirthWave clinician speaking with two visitors during a consultation." fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover object-[50%_56%]" />
            </div>
            <span aria-hidden="true" className="absolute -start-3 top-[9%] grid size-16 place-items-center rounded-full border-[3px] border-paper bg-linear-to-br from-[#fbeee8] to-[#f3d7cc] text-terracotta-deep shadow-md sm:size-20">
              <Footprints className="size-8 -rotate-12 sm:size-10" strokeWidth={1.5} />
            </span>
          </figure>
        </div>

        <div className="mt-10 flex items-center gap-3 sm:gap-4">
          <span aria-hidden="true" className="h-px flex-1 bg-terracotta/35" />
          <h3 className="rounded-full bg-[#f6e0da] px-4 py-2 text-center font-body text-sm! font-semibold tracking-wide text-terracotta-deep uppercase sm:px-6">{detailsHeading}</h3>
          <span aria-hidden="true" className="h-px flex-1 bg-terracotta/35" />
        </div>
        <ul aria-label={detailsHeading} role="list" className="mt-4 grid gap-3 lg:grid-cols-2 lg:gap-x-5">
          {details.map(({ title, body }, index) => {
            const Icon = detailIcons[index];
            return (
              <li key={title} className="group relative isolate flex min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-paper px-4 py-3 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] hover:-translate-y-1.5 hover:border-terracotta/70 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_5%,white)] hover:shadow-[0_20px_36px_-22px_rgba(74,45,36,0.36),0_6px_14px_-10px_rgba(140,90,74,0.24)] motion-reduce:transform-none motion-reduce:transition-none sm:px-5">
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-3 start-0 w-1 origin-center scale-y-0 rounded-e-full bg-terracotta-deep transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-y-100 motion-reduce:transition-none" />
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f6e0da] text-terracotta-deep transition-[transform,background-color,color,box-shadow] duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:bg-terracotta-deep group-hover:text-white group-hover:shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-terracotta)_20%,transparent)] motion-reduce:transition-none sm:size-14">
                  <Icon aria-hidden="true" className="size-6 transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-110 motion-reduce:transition-none sm:size-7" />
                </span>
                <div className="min-w-0">
                  <h4 className="text-[clamp(1.125rem,1.03rem+0.35vw,1.375rem)]! font-semibold leading-tight text-ink">{title}</h4>
                  <p className="mt-1 text-base leading-relaxed text-ink-soft">{body}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 grid items-center gap-5 rounded-3xl bg-linear-to-r from-[#f6ded7] via-[#fbedE8] to-[#f5dcd4] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto]">
          <Image src="/images/hero-artwork/birthwave-mother-cradling-baby-line-art-v1.png" alt="" width={112} height={112} className="size-24 object-contain mix-blend-multiply" />
          <div className="sm:border-s sm:border-terracotta/60 sm:ps-5">
            <h3 className="text-[clamp(1.25rem,1.1rem+0.45vw,1.625rem)]! font-semibold leading-tight text-ink">{closing.title}</h3>
            <p className="mt-2 max-w-3xl text-base leading-[var(--leading-relaxed)] text-ink-soft">{closing.body}</p>
          </div>
          <div className="sm:col-start-2 xl:col-start-3">
            <Button href={cta.href} variant="primary" className="max-w-full rounded-full whitespace-normal">{cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
