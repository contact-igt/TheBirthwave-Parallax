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
            <li key={title} className="relative flex min-w-0 flex-col items-center rounded-3xl border border-[var(--color-border)] bg-paper px-4 pt-7 pb-6 text-center shadow-sm after:pointer-events-none after:absolute after:inset-x-1 after:bottom-0 after:h-2 after:rounded-b-3xl after:bg-terracotta/15">
              <span aria-hidden="true" className="absolute -top-5 grid size-10 place-items-center rounded-full bg-[#f8dfd5] font-semibold text-terracotta-deep">{String(index + 1).padStart(2, "0")}</span>
              <Image src={`/images/services/normal-birth-options-${stageArtwork[index]}.webp`} alt="" width={320} height={320} sizes="112px" className="size-28 object-contain mix-blend-multiply" />
              <h3 className="mt-2 text-[clamp(1.125rem,1rem+0.35vw,1.375rem)]! font-semibold leading-tight text-ink">{title}</h3>
              <p className="mt-2 font-semibold text-terracotta-deep">{summary}</p>
              <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">{lead}</p>
              <details className="mt-auto w-full pt-4 text-left">
                <summary className="cursor-pointer rounded-sm border-t border-[var(--color-border)] pt-3 font-semibold text-terracotta-deep focus-visible:outline-2 focus-visible:outline-offset-4">More about this stage</summary>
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
