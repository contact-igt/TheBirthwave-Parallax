import Image from "next/image";
import { Heart } from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { normalBirthComfort } from "@/content/normal-birth-delivery-landing-content";

const comfortArtwork = ["breathing", "movement", "massage", "pain-relief", "partner", "choices"] as const;

export function NormalBirthComfort() {
  const { eyebrow, heading, paragraphs, items, closingStatement, cta } = normalBirthComfort;

  return (
    <section id="nbd-comfort" aria-labelledby="nbd-comfort-heading" className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[38rem] bg-[url('/images/services/normal-birth-comfort-background-v1.webp')] bg-top-left bg-no-repeat bg-size-[auto_38rem] opacity-30 mask-[linear-gradient(to_bottom,black_45%,transparent)] lg:max-h-[64rem] lg:bg-size-[100%_auto] lg:opacity-60"
      />
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
          <div className="relative z-10 mx-auto min-w-0 max-w-3xl text-center">
            <p className="eyebrow mx-auto w-fit text-center">{eyebrow}</p>
            <h2 id="nbd-comfort-heading" className="mt-4 text-balance text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">{heading}</h2>
            <div className="mx-auto mt-5 max-w-[65ch] space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-lg justify-self-end isolate p-2 before:absolute before:inset-0 before:-z-10 before:-rotate-6 before:rounded-[46%_25%_38%_30%] before:bg-terracotta/20">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[44%_14%_35%_28%/45%_18%_35%_28%]">
              <Image src="/images/clinic/birthwave-antenatal-movement-coaching.png" alt="Participants practise supported movement at a BirthWave antenatal workshop." fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" style={{ objectPosition: "7% 8%" }} />
            </div>
            <Heart aria-hidden="true" className="pointer-events-none absolute start-[12%] top-[25%] size-8 -rotate-12 text-terracotta-deep/70 sm:size-10" />
          </figure>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {items.map(({ title, paragraphs: body }, index) => (
            <article key={title} className="group relative isolate flex min-w-0 flex-col gap-4 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-paper p-4 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] hover:-translate-y-2 hover:border-terracotta/70 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_5%,white)] hover:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.4),0_8px_18px_-12px_rgba(140,90,74,0.28)] focus-within:-translate-y-2 focus-within:border-terracotta/70 focus-within:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.34)] motion-reduce:transform-none motion-reduce:transition-none md:grid md:grid-cols-[minmax(0,5rem)_minmax(0,1fr)] md:items-center lg:p-5 2xl:grid-cols-[minmax(0,7rem)_minmax(0,1fr)]">
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent via-terracotta/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
              <Image src={`/images/services/normal-birth-comfort-${comfortArtwork[index]}.webp`} alt="" width={320} height={320} sizes="(min-width: 1536px) 112px, (min-width: 768px) 80px, 112px" className="aspect-[4/5] w-28 self-center rounded-[45%_45%_37%_37%] object-contain mix-blend-multiply transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:-rotate-2 motion-reduce:transition-none md:w-full" />
              <div className="min-w-0">
                <h3 className="text-[clamp(1.25rem,1.1rem+0.45vw,1.625rem)]! font-semibold leading-tight text-ink">{title}</h3>
                <div className="mt-2 space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                  {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid items-center gap-4 rounded-3xl bg-linear-to-r from-[#fae6df] to-[#f7ddd3] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-6 xl:rounded-full">
          <Heart aria-hidden="true" className="size-12 rounded-full bg-paper/65 p-2.5 text-terracotta-deep" />
          <p className="text-base font-semibold leading-[var(--leading-relaxed)] text-ink sm:border-s sm:border-terracotta/60 sm:ps-5">{closingStatement}</p>
          <div className="sm:col-start-2 xl:col-start-3">
            <Button href={cta.href} variant="primary" className="max-w-full rounded-full whitespace-normal">{cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
