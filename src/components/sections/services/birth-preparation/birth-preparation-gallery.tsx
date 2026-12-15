import Image from "next/image";
import type { CSSProperties } from "react";
import { birthPrepGallery } from "@/content/birth-preparation-landing-content";
import { BirthPrepReveal } from "./birth-preparation-reveal";
import { Sparkles } from "@/components/ui/lucide";

const workshopPhotos = [
  { src: "/images/services/screen (1).png", alt: "Birth educator presenting to expectant parents during a workshop", position: "50% 50%" },
  { src: "/images/web-ready/exp04695.jpg", alt: "Doctor answering questions during a prenatal workshop", position: "50% 38%" },
  { src: "/images/services/screen (2).png", alt: "An educator guides a participant through a comfortable position during a birth preparation workshop", position: "50% 42%" },
  { src: "/images/web-ready/exp04661.jpg", alt: "Educator demonstrating newborn care with a training doll", position: "50% 40%" },
  { src: "/images/services/EXP01034-200kb.jpg", alt: "A care professional speaks with a patient during a consultation", position: "50% 42%" },
] as const;

/**
 * Section 08 — Inside Our Workshops (A Look at the Learning Experience).
 * Visual reflections on practical preparation, partner support, and guided discussions.
 */
export function BirthPrepGallery() {
  return (
    <section
      id="birth-prep-gallery"
      aria-labelledby="birth-prep-gallery-heading"
      className="relative isolate overflow-hidden bg-[#f8f9f8] section-pad"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/services/birth-prep-topics-background-v1.png')] bg-cover bg-center" />
      <BirthPrepReveal mode="gallery" className="container-birthwave relative">
        <div className="max-w-3xl">
          <p className="eyebrow" data-birth-prep-item style={{ "--birth-prep-index": 0 } as CSSProperties}>{birthPrepGallery.eyebrow}</p>
          <h2
            id="birth-prep-gallery-heading"
            data-birth-prep-item
            style={{ "--birth-prep-index": 1 } as CSSProperties}
            className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {birthPrepGallery.heading}
          </h2>
          <div data-birth-prep-item style={{ "--birth-prep-index": 2 } as CSSProperties} className="mt-5 space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {birthPrepGallery.intro.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        {/* 5 Workshop Moments */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {birthPrepGallery.captions.map((caption, idx) => (
            <div
              key={caption}
              data-service-motion-card
              data-birth-prep-item
              style={{ "--birth-prep-index": idx } as CSSProperties}
              className="group relative isolate overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/95 shadow-[0_12px_32px_-22px_rgba(76,55,47,0.24)] transition-[transform,box-shadow,border-color,background-color] duration-400 ease-out hover:z-10 hover:-translate-y-1.5 hover:border-[#d9b6a9] hover:bg-white hover:shadow-[0_24px_48px_-24px_rgba(76,55,47,0.38)] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-paper-dim">
                <Image src={workshopPhotos[idx].src} alt={workshopPhotos[idx].alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transform-none motion-reduce:transition-none" style={{ objectPosition: workshopPhotos[idx].position }} data-birth-prep-depth />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3d241e]/25 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-75 motion-reduce:transition-none" />
              </div>
              <div className="flex items-center justify-between px-6 pt-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#ead2c8] bg-[#fbf1ec] px-3 py-1.5 font-body text-xs font-semibold tracking-[0.08em] text-terracotta-deep uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-[background-color,border-color,color] duration-300 group-hover:border-[#c89482] group-hover:bg-[#f4e1d8]">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-[#b97862] ring-2 ring-[#e8c9bd] transition-[background-color,box-shadow] duration-300 group-hover:bg-terracotta-deep group-hover:ring-[#dfb7a8]" />
                  <span>Moment {idx + 1}</span>
                </span>
                <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-[#f9eae3] text-terracotta-deep transition-[transform,background-color,color,box-shadow] duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-terracotta-deep group-hover:text-white group-hover:shadow-[0_7px_16px_-7px_rgba(112,65,49,0.65)] motion-reduce:transform-none motion-reduce:transition-none">
                  <Sparkles className="size-4 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none" strokeWidth={1.6} />
                </span>
              </div>
              <p className="px-6 pb-6 pt-4 text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-terracotta-deep">
                {caption}
              </p>
            </div>
          ))}
        </div>
      </BirthPrepReveal>
    </section>
  );
}
