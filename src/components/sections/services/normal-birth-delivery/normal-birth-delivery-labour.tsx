import { ArrowRight } from "@/components/ui/lucide";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { normalBirthLabour } from "@/content/normal-birth-delivery-landing-content";

const stageArtwork = ["labour", "position", "wellbeing", "placenta"] as const;

export function NormalBirthLabour() {
  const { eyebrow, heading, paragraphs, stages, closing } = normalBirthLabour;

  return (
    <section id="nbd-labour" aria-labelledby="nbd-labour-heading" className="relative isolate scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[38rem] bg-[url('/images/services/normal-birth-labour-background-v1.webp')] bg-top bg-no-repeat bg-size-[auto_38rem] opacity-30 mask-[linear-gradient(to_bottom,black_45%,transparent)] lg:max-h-[64rem] lg:bg-size-[100%_auto] lg:opacity-60"
      />
      <div className="container-birthwave">
        <header className="relative z-10 mx-auto max-w-6xl text-center">
          <p className="eyebrow mx-auto w-fit text-center">{eyebrow}</p>
          <h2 id="nbd-labour-heading" className="mx-auto mt-4 max-w-5xl text-balance text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">{heading}</h2>
          <div className="mx-auto mt-5 max-w-2xl space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </header>

        <ol id="nbd-labour-stages" role="list" className="mt-12 grid scroll-mt-[var(--header-height)] gap-x-4 gap-y-9 sm:grid-cols-2 xl:grid-cols-4 xl:gap-x-9">
          {stages.map(({ title, summary, paragraphs: [lead, ...details] }, index) => (
            <li key={title} className="group relative isolate flex min-w-0 flex-col items-center overflow-visible rounded-3xl border border-[var(--color-border)] bg-paper px-4 pt-7 pb-6 text-center shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] after:pointer-events-none after:absolute after:inset-x-1 after:bottom-0 after:z-[-1] after:h-2 after:rounded-b-3xl after:bg-terracotta/15 after:transition-[height,background-color] after:duration-500 hover:-translate-y-2 hover:border-terracotta/70 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_5%,white)] hover:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.4),0_8px_18px_-12px_rgba(140,90,74,0.28)] hover:after:h-3 hover:after:bg-terracotta/30 focus-within:-translate-y-2 focus-within:border-terracotta/70 focus-within:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.34)] motion-reduce:transform-none motion-reduce:transition-none motion-reduce:after:transition-none">
              <span aria-hidden="true" className="absolute -top-5 grid size-10 place-items-center rounded-full bg-[#f8dfd5] font-semibold text-terracotta-deep shadow-sm transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-terracotta-deep group-hover:text-white group-hover:shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-terracotta)_22%,transparent)] motion-reduce:transition-none">{String(index + 1).padStart(2, "0")}</span>
              <div className="relative mb-4 flex h-36 w-full items-center justify-center overflow-hidden rounded-[1.15rem] bg-linear-to-br from-[#f9eee8] via-[#f7e5dc] to-[#f4eee2] sm:h-40">
                <Image src={`/images/services/normal-birth-options-${stageArtwork[index]}.webp`} alt="" width={320} height={320} sizes="(min-width: 1280px) 300px, (min-width: 640px) 40vw, 90vw" className="relative z-10 h-full w-full object-contain p-2 mix-blend-multiply transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:-rotate-2 motion-reduce:transition-none" />
              </div>
              <h3 className="mt-2 text-[clamp(1.125rem,1rem+0.35vw,1.375rem)]! font-semibold leading-tight text-ink">{title}</h3>
              <p className="mt-2 font-semibold text-terracotta-deep">{summary}</p>
              <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">{lead}</p>
              <details className="mt-auto w-full pt-4 text-left">
                <summary className="cursor-pointer rounded-sm border-t border-[var(--color-border)] pt-3 font-semibold text-terracotta-deep transition-[border-color,color] duration-300 hover:border-terracotta/60 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none">More about this stage</summary>
                <div className="mt-2 space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                  {details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </details>
              {index < stages.length - 1 && (
                <span aria-hidden="true" className="absolute top-1/2 -end-9 hidden size-8 -translate-y-1/2 place-items-center rounded-full bg-[#f8dfd5] text-terracotta-deep xl:grid"><ArrowRight className="size-4" /></span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-8 grid items-center gap-5 rounded-3xl bg-linear-to-r from-[#f8e0d7] to-[#faebe5] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:rounded-[3rem]">
          <Image src="/images/hero-artwork/birthwave-mother-cradling-baby-line-art-v1.png" alt="" width={112} height={112} className="size-24 object-contain mix-blend-multiply" />
          <div className="sm:border-s sm:border-terracotta/60 sm:ps-5">
            <h3 className="text-xl font-semibold leading-tight text-ink">{closing.title}</h3>
            <p className="mt-2 max-w-2xl text-base leading-[var(--leading-relaxed)] text-ink-soft">{closing.body}</p>
          </div>
          <div className="sm:col-start-2 xl:col-start-3">
            <Button href="#nbd-enquiry" variant="primary" className="max-w-full rounded-full whitespace-normal">Talk to Your Doctor</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
