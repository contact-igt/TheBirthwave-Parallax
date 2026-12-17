import { HeartHandshake } from "@/components/ui/lucide";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { normalBirthOptions } from "@/content/normal-birth-delivery-landing-content";

const factorArtwork = ["history", "position", "placenta", "wellbeing", "experience", "labour"] as const;

export function NormalBirthOptions() {
  const { eyebrow, heading, paragraphs, factors, question, closingStatement, cta } = normalBirthOptions;

  return (
    <section id="nbd-options" aria-labelledby="nbd-options-heading" className="relative isolate bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/services/normal-birth-options-background-v1.webp')] bg-top-right bg-no-repeat bg-size-[auto_42rem] opacity-30 mask-[linear-gradient(to_bottom,black_55%,transparent)] lg:bg-size-[100%_auto] lg:opacity-55"
      />
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="nbd-options-heading" className="mt-4 max-w-3xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
              {heading}
            </h2>
            <div className="mt-5 max-w-2xl space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <figure className="relative isolate before:absolute before:inset-[3%_42%_14%_0] before:-z-10 before:-rotate-6 before:rounded-[45%_40%_30%_35%] before:bg-terracotta/15">
            <div className="relative ms-2 aspect-[16/10] overflow-hidden rounded-[22%_8%_29%_20%/28%_10%_18%_25%] lg:ms-6">
              <Image
                src="/images/clinic/consultation3.webp"
                alt="A BirthWave clinician speaking with visitors across her desk."
                fill
                sizes="(max-width: 1023px) 92vw, 46vw"
                className="object-cover object-[50%_48%]"
              />
            </div>
          </figure>
        </div>

        <ol role="list" className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 xl:grid-cols-3 xl:gap-5">
          {factors.map(({ title, body }, index) => {
            const artwork = factorArtwork[index];
            return (
              <li key={title} className="group relative isolate flex min-w-0 flex-col gap-4 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-paper p-4 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] hover:-translate-y-2 hover:border-terracotta/70 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_5%,white)] hover:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.4),0_8px_18px_-12px_rgba(140,90,74,0.28)] motion-reduce:transform-none motion-reduce:transition-none lg:p-5">
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent via-terracotta/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
                <div className="relative flex justify-center">
                  <span aria-hidden="true" className="absolute start-0 top-0 grid size-9 place-items-center rounded-full bg-terracotta-deep text-sm font-semibold tabular-nums text-white shadow-sm transition-[transform,box-shadow] duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-terracotta)_22%,transparent)] motion-reduce:transition-none">{String(index + 1).padStart(2, "0")}</span>
                  <Image
                    src={`/images/services/normal-birth-options-${artwork}.webp`}
                    alt=""
                    width={320}
                    height={320}
                    sizes="(min-width: 1024px) 128px, 112px"
                    className="size-28 object-contain mix-blend-multiply transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:-rotate-2 motion-reduce:transition-none lg:size-32"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-card-title font-semibold leading-tight text-ink">{title}</h3>
                  <p className="mt-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">{body}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 grid items-start gap-5 rounded-[2rem] bg-[linear-gradient(110deg,#f7dfd6,#fae9e2)] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-7 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:items-center xl:gap-7 xl:rounded-[4rem] xl:px-10">
          <HeartHandshake aria-hidden="true" className="size-12 rounded-full bg-paper p-2.5 text-terracotta-deep" />
          <div className="sm:border-s sm:border-terracotta/45 sm:ps-5">
            <h3 className="max-w-2xl text-xl font-semibold leading-tight text-ink">{question.title}</h3>
            <div className="mt-3 max-w-3xl space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {question.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p className="text-ink"><strong>{closingStatement}</strong></p>
            </div>
          </div>
          <div className="sm:col-start-2 xl:col-start-3">
            <Button href={cta.href} variant="primary" className="max-w-full rounded-full whitespace-normal text-left">{cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
