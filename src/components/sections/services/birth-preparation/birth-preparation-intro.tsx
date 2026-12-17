import Image from "next/image";
import type { CSSProperties } from "react";
import { birthPrepIntro } from "@/content/birth-preparation-landing-content";
import { BirthPrepImage } from "./birth-preparation-image";
import { BirthPrepReveal } from "./birth-preparation-reveal";

const LEARNING_IMAGES = [
  "birth-prep-landing-learning-labour",
  "birth-prep-landing-learning-movement",
  "birth-prep-landing-learning-support",
  "birth-prep-landing-preferences",
] as const;

/** Section 2 — learning outcomes arranged around the central birth-preparation illustration. */
export function BirthPrepIntro() {
  return (
    <section id="birth-prep-understand" aria-labelledby="birth-prep-understand-heading" className="relative isolate overflow-hidden bg-paper section-pad">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-paper)_88%,transparent),color-mix(in_srgb,var(--color-paper)_80%,transparent)),url('/images/services/birth-prep-understand-background-v1.png')] bg-cover bg-center" />

      <BirthPrepReveal mode="gentle" className="relative z-10 container-birthwave">
        <header className="mx-auto max-w-5xl text-center">
          <p className="eyebrow mx-auto w-fit text-center">{birthPrepIntro.eyebrow}</p>
          <h2 id="birth-prep-understand-heading" className="mx-auto mt-4 max-w-4xl text-[clamp(2.1rem,1.45rem+2.2vw,3.35rem)] leading-[1.06] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {birthPrepIntro.heading}
          </h2>
          <div className="mx-auto mt-5 max-w-4xl space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft sm:text-lg">
            {birthPrepIntro.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </header>

        <div className="relative mx-auto mt-12 max-w-7xl lg:mt-14">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--birth-prep-sky-wash)_88%,white)_0%,color-mix(in_srgb,var(--birth-prep-sky-wash)_58%,transparent)_68%,transparent_72%)] lg:block" />

          <ol className="relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(13rem,0.72fr)_minmax(0,1fr)] lg:grid-rows-[repeat(2,minmax(15rem,1fr))] lg:items-center lg:gap-x-6 lg:gap-y-6">
            {birthPrepIntro.points.map((point, index) => {
              const imageOnRight = index === 0 || index === 3;
              return (
                <li
                  key={point.title}
                  data-birth-prep-item
                  data-service-motion-card
                  style={{ "--birth-prep-index": index } as CSSProperties}
                  className={`group relative grid min-h-48 grid-cols-[minmax(0,1fr)_6.25rem] items-center gap-3 overflow-hidden rounded-[1.75rem] border border-white/90 bg-white/95 p-4 shadow-[0_14px_35px_-26px_rgba(29,73,104,0.42)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--color-terracotta)_35%,white)] hover:bg-white hover:shadow-[0_22px_42px_-24px_rgba(29,73,104,0.4)] motion-reduce:transform-none motion-reduce:transition-none sm:grid-cols-[minmax(0,1fr)_8rem] sm:gap-4 sm:p-5 lg:col-span-1 lg:min-h-[15rem] lg:grid-cols-[minmax(0,1fr)_7rem] lg:gap-3 lg:p-4 xl:grid-cols-[minmax(0,1fr)_8rem] xl:gap-4 xl:p-5 ${index === 0 ? "lg:col-start-1 lg:row-start-1" : ""} ${index === 1 ? "lg:col-start-3 lg:row-start-1" : ""} ${index === 2 ? "lg:col-start-1 lg:row-start-2" : ""} ${index === 3 ? "lg:col-start-3 lg:row-start-2" : ""}`}
                >
                  <span aria-hidden="true" className="absolute -bottom-8 -left-7 size-20 rounded-full bg-[color-mix(in_srgb,var(--birth-prep-sky-wash)_75%,transparent)]" />
                  <div className={`relative z-10 min-w-0 ${imageOnRight ? "order-1" : "order-2 lg:order-1"}`}>
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--color-terracotta-deep)] font-display text-sm font-semibold text-white shadow-[0_6px_14px_-8px_rgba(45,36,33,0.6)] sm:size-11">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 !text-[0.9375rem] leading-[1.15] font-semibold tracking-[var(--tracking-tight)] text-ink transition-colors duration-300 group-hover:text-terracotta-deep sm:!text-base xl:!text-[1.0625rem]">{point.title}</h3>
                    <p className="mt-1.5 text-xs leading-[1.38] text-ink-soft sm:text-[0.8125rem] xl:text-sm">{point.body}</p>
                  </div>
                  <div className={`relative z-10 w-full ${imageOnRight ? "order-2" : "order-1 lg:order-2"}`}>
                    <BirthPrepImage
                      imageKey={LEARNING_IMAGES[index]}
                      corner={index % 2 === 0 ? "tr" : "tl"}
                      aspect="aspect-[4/5]"
                      className="!rounded-[46%] border-[0.3rem] border-white shadow-[0_5px_18px_-12px_rgba(22,49,69,0.45)] sm:border-[0.4rem]"
                    />
                  </div>
                </li>
              );
            })}

            <li aria-hidden="true" className="relative z-10 order-first mx-auto w-full max-w-[17rem] sm:col-span-2 lg:col-start-2 lg:col-span-1 lg:row-start-1 lg:row-span-2 lg:order-none lg:w-full lg:self-center">
              <div className="relative mx-auto aspect-[4/4.5] w-full max-w-[16rem] xl:max-w-[18rem]">
                <Image
                  src="/images/services/birth-prep-understand-cutout.png"
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 70vw, 320px"
                  className="object-contain drop-shadow-[0_18px_22px_rgba(65,89,104,0.12)]"
                />
              </div>
            </li>
          </ol>
        </div>
      </BirthPrepReveal>
    </section>
  );
}
