import { Baby, Cross, Heart, HeartPulse, Milk, ShieldPlus } from "@/components/ui/lucide";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { normalBirthFirstHours } from "@/content/normal-birth-delivery-landing-content";

const artwork = [
  { image: "maternal", icon: HeartPulse },
  { image: "bonding", icon: Baby },
  { image: "feeding", icon: Milk },
  { image: "healing", icon: Cross },
  { image: "pelvic", icon: ShieldPlus },
  { image: "emotional", icon: Heart },
] as const;
const motherAndBaby = "/images/hero-artwork/birthwave-mother-cradling-baby-line-art-v1.png";

export function NormalBirthFirstHours() {
  const { eyebrow, heading, paragraphs, topics, closing, cta } = normalBirthFirstHours;

  return (
    <section id="nbd-first-hours" aria-labelledby="nbd-first-hours-heading" className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[38rem] bg-[url('/images/services/normal-birth-first-hours-background-v1.webp')] bg-top bg-no-repeat bg-size-[auto_38rem] opacity-30 mask-[linear-gradient(to_bottom,black_45%,transparent)] lg:max-h-[64rem] lg:bg-size-[100%_auto] lg:opacity-60"
      />
      <div className="container-birthwave">
        <header className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="eyebrow mx-auto w-fit text-center">{eyebrow}</p>
          <h2 id="nbd-first-hours-heading" className="mx-auto mt-4 max-w-3xl text-balance text-[clamp(2rem,1.4rem+2.6vw,3.4rem)] leading-[1.08] font-semibold tracking-[var(--tracking-tight)] text-ink">{heading}</h2>
          <p className="mx-auto mt-5 max-w-[68ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{paragraphs.join(" ")}</p>
        </header>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:mt-10">
          {topics.map(({ title, paragraphs: body }, index) => {
            const { image, icon: Icon } = artwork[index];
            return (
              <article key={title} className="group relative isolate flex min-w-0 items-center gap-4 overflow-hidden rounded-[1.75rem] border border-terracotta/20 bg-paper p-4 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] hover:-translate-y-2 hover:border-terracotta/60 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_4%,white)] hover:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.38),0_8px_18px_-12px_rgba(140,90,74,0.24)] motion-reduce:transform-none motion-reduce:transition-none sm:p-5 sm:gap-5">
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-0 z-10 h-px bg-linear-to-r from-transparent via-terracotta/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-[1.15rem] sm:h-24 sm:w-36 xl:h-28 xl:w-44">
                  <Image src={`/images/services/normal-birth-first-hours-${image}-illustration-transparent.png`} alt="" fill sizes="(min-width: 1280px) 176px, (min-width: 640px) 144px, 112px" className="scale-125 object-contain transition-transform duration-700 ease-[var(--ease-signature)] group-hover:scale-[1.35] group-hover:-rotate-2 motion-reduce:transition-none" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f8dcd3] text-terracotta-deep transition-[transform,background-color,color,box-shadow] duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:bg-terracotta-deep group-hover:text-white group-hover:shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-terracotta)_20%,transparent)] motion-reduce:transition-none sm:size-12">
                      <Icon aria-hidden="true" className="size-6 transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-110 motion-reduce:transition-none" />
                    </span>
                    <h3 className="min-w-0 flex-1 text-[clamp(1.125rem,1rem+0.45vw,1.45rem)]! font-semibold leading-tight text-ink">{title}</h3>
                  </div>
                  <div className="space-y-2 text-base leading-snug text-ink-soft">
                    {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 grid items-center gap-5 rounded-[2rem] bg-linear-to-r from-[#f7dbd2] via-[#fbe6df] to-[#fae9e3] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:rounded-[4rem]">
          <Image src={motherAndBaby} alt="" width={128} height={128} className="size-24 object-contain mix-blend-multiply sm:size-28" />
          <div className="min-w-0 sm:border-s sm:border-terracotta/60 sm:ps-6">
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
