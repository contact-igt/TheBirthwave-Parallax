import { CalendarClock, Check, CircleAlert, ClipboardCheck, ClipboardPlus, Heart, MessagesSquare } from "lucide-react";
import Image from "next/image";
import { normalBirthConsultation } from "@/content/normal-birth-delivery-landing-content";
import { Button } from "@/components/ui/button";

const stepIcons = [Heart, MessagesSquare, ClipboardPlus, CalendarClock, ClipboardCheck] as const;

export function NormalBirthConsultation() {
  const { eyebrow, heading, intro, steps, checklist, cta } = normalBirthConsultation;

  return (
    <section id="nbd-consultation" aria-labelledby="nbd-consultation-heading" className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[38rem] bg-[url('/images/services/normal-birth-consultation-background-v1.webp')] bg-top bg-no-repeat bg-size-[auto_38rem] opacity-30 mask-[linear-gradient(to_bottom,black_45%,transparent)] lg:max-h-[64rem] lg:bg-size-[100%_auto] lg:opacity-60"
      />
      <div aria-hidden="true" className="pointer-events-none absolute end-0 top-10 -z-10 hidden size-64 rounded-[50%_20%_30%_55%] bg-terracotta/10 lg:block">
        <Image src="/images/hero-artwork/birthwave-mother-cradling-baby-line-art-v1.png" alt="" fill sizes="256px" className="object-contain p-6 mix-blend-multiply" />
      </div>

      <div className="container-birthwave">
        <header className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="nbd-consultation-heading" className="mt-4 text-balance text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">{heading}</h2>
          <p className="mx-auto mt-5 max-w-[65ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{intro}</p>
        </header>

        <ol role="list" className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2">
          {steps.map(({ number, title, body }, index) => {
            const Icon = stepIcons[index];
            return (
              <li key={number} className="relative isolate grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-3xl border border-terracotta/20 bg-paper p-4 shadow-sm last:lg:col-span-2 sm:gap-6 sm:p-6">
                <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f8dfd7] text-terracotta-deep sm:size-20">
                  <Icon aria-hidden="true" className="size-6 sm:size-10" />
                </div>
                <div className="min-w-0 sm:border-s sm:border-terracotta/30 sm:ps-5">
                  <h3 className="text-[clamp(1.125rem,1rem+0.45vw,1.5rem)]! font-semibold leading-tight text-ink">Step {number} &mdash; {title}</h3>
                  <p className="mt-2 max-w-[56ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{body}</p>
                </div>
                {index === steps.length - 1 && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden w-[46%] bg-[url('/images/services/normal-birth-consultation-next-steps.webp')] bg-contain bg-right-bottom bg-no-repeat xl:block" />
                )}
              </li>
            );
          })}
        </ol>

        <div className="mt-7 grid items-center gap-5 rounded-3xl bg-linear-to-r from-[#f8ddd5] to-[#f9e5df] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-6">
          <span className="grid size-14 place-items-center rounded-full bg-paper/70 text-terracotta-deep sm:size-20">
            <CircleAlert aria-hidden="true" className="size-8 sm:size-10" />
          </span>
          <div className="min-w-0 sm:border-s sm:border-terracotta/60 sm:ps-5">
            <h3 className="text-[clamp(1.25rem,1.1rem+0.45vw,1.625rem)]! font-semibold leading-tight text-ink">{checklist.title}</h3>
            <ul role="list" className="mt-3 grid gap-x-5 gap-y-2 text-base leading-snug text-ink-soft md:grid-cols-2">
              {checklist.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-terracotta-deep text-white"><Check className="size-3" /></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-base leading-snug text-ink-soft">{checklist.note}</p>
          </div>
          <div className="flex justify-center sm:col-span-full">
            <Button href={cta.href} variant="primary" className="max-w-full rounded-full text-center whitespace-normal [&>svg]:shrink-0">{cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
