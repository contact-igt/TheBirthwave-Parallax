import Image from "next/image";
import { Button } from "@/components/ui/button";
import { vbacFirstVisit } from "@/content/pages/vbac";
import { VbacReveal } from "./vbac-reveal";

const firstVisitArtwork = [
  { src: "/images/services/postpartum-emotional-baby-blues.webp", alt: "Illustration of a mother holding her newborn" },
  { src: "/images/services/postpartum-emotional-anxiety.webp", alt: "Illustration of a woman reflecting" },
  { src: "/images/services/postpartum-emotional-reach-out.webp", alt: "Illustration representing care and support" },
];

/** Section 07 — the first conversation, shown as an illustrated three-step timeline. */
export function VbacFirstVisit() {
  return (
    <section id="vbac-first-visit" aria-labelledby="vbac-first-visit-heading" className="relative isolate overflow-hidden bg-paper section-pad border-t border-[var(--color-border)]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/services/birth-prep-learning-experience-background-v1.png')] bg-cover bg-center" />
      <VbacReveal className="container-birthwave">
        <div className="max-w-2xl md:mx-auto md:text-center">
          <p className="eyebrow">{vbacFirstVisit.eyebrow}</p>
          <h2 id="vbac-first-visit-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {vbacFirstVisit.heading}
          </h2>
        </div>

        <div className="relative mt-12 md:mt-16">
          <div className="pointer-events-none absolute left-[16.67%] right-[16.67%] top-0 z-0 hidden h-16 md:block" aria-hidden="true">
            <span className="absolute inset-x-0 top-8 h-px bg-gradient-to-r from-transparent via-terracotta/55 to-transparent" />
            <span className="absolute left-1/4 top-[1.7rem] size-1.5 -translate-x-1/2 rounded-full bg-terracotta-deep/70" />
            <span className="absolute left-3/4 top-[1.7rem] size-1.5 -translate-x-1/2 rounded-full bg-terracotta-deep/70" />
          </div>
          <div className="relative ml-3.5 space-y-10 border-l border-[var(--color-border)] pl-7 md:ml-0 md:grid md:grid-cols-3 md:gap-8 md:space-y-0 md:border-l-0 md:pl-0">
            {vbacFirstVisit.steps.map((step, index) => (
              <article
                key={step.number}
                data-service-motion-card
                className="group relative z-10 flex flex-col rounded-3xl border border-terracotta/25 bg-white/90 p-5 shadow-[0_12px_30px_-26px_rgba(65,40,30,0.4)] transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta-deep hover:bg-white hover:shadow-[0_20px_36px_-26px_rgba(97,54,38,0.32)] motion-reduce:transform-none motion-reduce:transition-none md:mt-10 md:items-center md:p-6 md:pt-12 md:text-center"
              >
                <span className="absolute -left-[2.8rem] z-10 mb-4 flex size-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-paper text-xs font-semibold text-terracotta-deep shadow-2xs transition-colors duration-300 group-hover:border-terracotta-deep group-hover:bg-terracotta-deep group-hover:text-white motion-reduce:transition-none md:absolute md:left-1/2 md:top-0 md:size-16 md:-translate-x-1/2 md:-translate-y-1/2 md:text-lg">
                  {step.number}
                </span>
                <Image
                  src={firstVisitArtwork[index].src}
                  alt={firstVisitArtwork[index].alt}
                  width={128}
                  height={128}
                  sizes="(min-width: 768px) 128px, 112px"
                  className="mb-3 size-28 object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none md:size-32"
                />
                <h3 className="text-base font-semibold text-ink sm:text-lg">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-[var(--leading-relaxed)] text-ink-soft">{step.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-start md:justify-center">
          <Button href={vbacFirstVisit.cta.href} variant="primary">
            {vbacFirstVisit.cta.label.replace(/\s*â†—$/, "")}
          </Button>
        </div>
      </VbacReveal>
    </section>
  );
}
