import Image from "next/image";
import { Heart } from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { normalBirthDeliveryPlan, normalBirthMedicalSupport } from "@/content/normal-birth-delivery-landing-content";

const artwork = [
  "normal-birth-comfort-pain-relief.webp",
  "normal-birth-options-position.webp",
  "normal-birth-options-wellbeing.webp",
  "normal-birth-options-history.webp",
  "normal-birth-comfort-choices.webp",
  "normal-birth-comfort-partner.webp",
];

const cornerPositions = [
  "top-0 left-0",
  "top-0 right-0 rotate-90",
  "bottom-0 right-0 rotate-180",
  "bottom-0 left-0 -rotate-90",
];

export function NormalBirthMedicalSupport() {
  const { eyebrow, heading, paragraphs, options, recommendation, philosophy } = normalBirthMedicalSupport;
  const { closing, cta } = normalBirthDeliveryPlan;
  const cards = [
    ...options,
    { title: recommendation.title, paragraphs: [recommendation.intro] },
    { title: philosophy.title, paragraphs: [philosophy.statement, philosophy.body] },
  ];

  return (
    <section id="nbd-medical-support" aria-labelledby="nbd-medical-support-heading" className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-[radial-gradient(ellipse_at_top_left,#f9e2d9,transparent_38%)] bg-paper section-pad">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-30 sm:opacity-55">
        {cornerPositions.map((position) => (
          <div
            key={position}
            className={`absolute size-[clamp(7rem,20vw,21rem)] bg-[url('/images/services/normal-birth-medical-support-corner-v1.webp')] bg-contain bg-no-repeat ${position}`}
          />
        ))}
      </div>
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
          <div className="relative z-10 mx-auto min-w-0 max-w-3xl text-center">
            <p className="eyebrow mx-auto w-fit text-center">{eyebrow}</p>
            <h2 id="nbd-medical-support-heading" className="mt-4 text-balance text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">{heading}</h2>
            <div className="mx-auto mt-5 max-w-[62ch] space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <figure className="relative isolate mx-auto w-full max-w-lg p-2 before:absolute before:inset-0 before:-z-10 before:-rotate-6 before:rounded-[46%_25%_38%_30%] before:bg-terracotta/20">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[52%_19%_43%_37%] border border-terracotta/40">
              <Image src="/images/services/postpartum-feeding-support.webp" alt="A mother receiving support while feeding her newborn." fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover object-center" />
            </div>
            <Heart aria-hidden="true" className="absolute start-1 top-1/4 size-9 -rotate-12 text-terracotta-deep" />
          </figure>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map(({ title, paragraphs: body }, index) => (
            <article key={title} className="group relative isolate flex min-w-0 flex-col gap-4 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-paper p-4 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1 before:origin-center before:scale-x-0 before:rounded-t-[inherit] before:bg-terracotta-deep before:transition-transform before:duration-500 hover:-translate-y-2 hover:border-terracotta/70 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_5%,white)] hover:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.4),0_8px_18px_-12px_rgba(140,90,74,0.28)] hover:before:scale-x-100 focus-within:-translate-y-2 focus-within:border-terracotta/70 focus-within:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.34)] focus-within:before:scale-x-100 motion-reduce:transform-none motion-reduce:transition-none motion-reduce:before:transition-none lg:p-5">
              <Image src={`/images/services/${artwork[index]}`} alt="" width={320} height={320} sizes="(min-width: 1536px) 112px, 96px" className="size-24 self-center rounded-[44%] object-contain mix-blend-multiply transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:-rotate-2 motion-reduce:transition-none 2xl:size-28" />
              <div className="min-w-0 text-center">
                <h3 className="text-[clamp(1.25rem,1.1rem+0.45vw,1.625rem)]! font-semibold leading-tight text-ink">{title}</h3>
                <div className="mt-2 space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                  {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {title === recommendation.title && (
                    <>
                      <ul className="mx-auto w-fit list-disc space-y-1 ps-5 text-start">
                        {recommendation.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <p>{recommendation.note}</p>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid items-center gap-5 rounded-3xl bg-linear-to-r from-[#fae5de] to-[#f7ddd3] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:rounded-[3rem]">
          <Image src="/images/hero-artwork/birthwave-mother-cradling-baby-line-art-v1.png" alt="" width={112} height={112} className="size-24 object-contain mix-blend-multiply" />
          <div className="sm:border-s sm:border-terracotta/60 sm:ps-5">
            <h3 className="text-xl font-semibold leading-tight text-ink">{closing.title}</h3>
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
