import { Check, Phone, Timer, TriangleAlert } from "@/components/ui/lucide";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { normalBirthWarningSigns } from "@/content/normal-birth-delivery-landing-content";



export function NormalBirthWarningSigns() {
  const { eyebrow, heading, paragraphs, groups, emergencyAdvice, closingStatement } = normalBirthWarningSigns;

  return (
    <section id="nbd-warning-signs" aria-labelledby="nbd-warning-signs-heading" className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[38rem] bg-[url('/images/services/normal-birth-warning-signs-background-v1.webp')] bg-top bg-no-repeat bg-size-[auto_38rem] opacity-30 mask-[linear-gradient(to_bottom,black_45%,transparent)] lg:max-h-[64rem] lg:bg-size-[100%_auto] lg:opacity-60"
      />
      <div className="container-birthwave">
        <header className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="eyebrow mx-auto w-fit text-center">{eyebrow}</p>
          <h2 id="nbd-warning-signs-heading" className="mx-auto mt-4 max-w-4xl text-balance text-[clamp(2rem,1.4rem+2.7vw,3.5rem)] leading-[1.08] font-semibold tracking-[var(--tracking-tight)] text-ink">{heading}</h2>
          <div className="mx-auto mt-5 max-w-[62ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </header>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {groups.map((group, index) => {
            const Icon = index === 0 ? Timer : Phone;
            return (
              <article key={group.heading} id={index === 1 ? "nbd-contact-maternity-team" : undefined} className="group relative isolate min-w-0 scroll-mt-[calc(var(--header-height)+1rem)] overflow-hidden rounded-[2rem] border border-terracotta/25 bg-paper p-4 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] hover:-translate-y-2 hover:border-terracotta/60 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_4%,white)] hover:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.38),0_8px_18px_-12px_rgba(140,90,74,0.24)] focus-within:-translate-y-2 focus-within:border-terracotta/60 focus-within:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.32)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-terracotta/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
                <div className="flex items-center gap-3 rounded-[2rem] bg-linear-to-r from-[#f8d6cc] to-[#fbe9e3] pe-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-paper bg-terracotta-deep text-white shadow-sm transition-[transform,box-shadow] duration-500 ease-[var(--ease-signature)] group-hover:scale-105 group-hover:shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-terracotta)_18%,transparent)] motion-reduce:transition-none sm:size-16">
                    <Icon aria-hidden="true" className="size-6 transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-110 motion-reduce:transition-none sm:size-8" />
                  </span>
                  <h3 className="py-2 text-[clamp(1.125rem,1rem+0.4vw,1.375rem)]! font-semibold leading-tight text-ink">{group.heading}</h3>
                </div>
                <div className="mt-5 flex flex-col items-stretch gap-4 lg:flex-row lg:items-start">
                  {index === 0 && (
                    <Image src="/images/services/normal-birth-comfort-pain-relief.webp" alt="" width={320} height={320} sizes="128px" className="w-28 shrink-0 self-center rounded-[42%] object-contain mix-blend-multiply transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-105 group-hover:-rotate-2 motion-reduce:transition-none lg:hidden xl:block 2xl:w-32" />
                  )}
                  <ul role="list" className="min-w-0 flex-1 space-y-3 text-base leading-snug text-ink">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-terracotta-deep text-white"><Check className="size-3.5" /></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {"note" in group && <p className="mt-4 border-t border-terracotta/25 pt-3 text-base leading-snug text-ink-soft">{group.note}</p>}
              </article>
            );
          })}
        </div>

        <div className="mt-6 grid items-center gap-4 rounded-[2rem] bg-linear-to-r from-[#f9d9d0] to-[#f8e2da] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto]">
          <TriangleAlert aria-hidden="true" className="size-11 shrink-0 text-terracotta-deep sm:size-14" />
          <div className="min-w-0 sm:border-s sm:border-terracotta/65 sm:ps-5">
            <p className="text-base font-semibold leading-snug text-ink">{emergencyAdvice}</p>
            <p className="mt-2 text-base leading-snug text-ink">{closingStatement}</p>
          </div>
          <div className="sm:col-start-2 xl:col-start-3">
            <Button href="#nbd-contact-maternity-team" variant="primary" className="max-w-full rounded-full whitespace-normal">When to Contact Your Team</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
