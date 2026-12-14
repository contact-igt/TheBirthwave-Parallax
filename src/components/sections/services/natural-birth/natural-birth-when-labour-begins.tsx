import { naturalBirthWhenLabourBegins } from "@/content/pages/natural-birth";
import { HeartHandshake, HeartPulse, PersonStanding, Wind } from "@/components/ui/lucide";
import Image from "next/image";
import { NaturalBirthReveal } from "./natural-birth-reveal";

const pointArtwork = ["movement", "breathing", "partner", "pain-relief"] as const;
const pointIcons = [PersonStanding, Wind, HeartHandshake, HeartPulse] as const;

/**
 * Section 05 — When Labour Begins.
 */
export function NaturalBirthWhenLabourBegins() {
  return (
    <section id="natural-birth-labour" aria-labelledby="natural-birth-labour-heading" className="relative isolate overflow-hidden bg-paper bg-[url('/images/natural-birth/natural-birth-labour-background-v1.png')] bg-cover bg-center section-pad">
      <NaturalBirthReveal className="container-birthwave relative z-10">
        <p className="eyebrow">{naturalBirthWhenLabourBegins.eyebrow}</p>
        <h2
          id="natural-birth-labour-heading"
          className="mt-4 max-w-4xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
        >
          {naturalBirthWhenLabourBegins.heading}
        </h2>

        {naturalBirthWhenLabourBegins.intro.map((para) => (
          <p key={para} className="mt-4 max-w-[56ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {para}
          </p>
        ))}

        <ol className="relative mt-12 grid gap-x-4 gap-y-10 md:grid-cols-2 xl:grid-cols-4 xl:before:absolute xl:before:top-6 xl:before:right-[12.5%] xl:before:left-[12.5%] xl:before:border-t xl:before:border-dashed xl:before:border-[#ca9b89]">
          {naturalBirthWhenLabourBegins.points.map((point, index) => {
            const Icon = pointIcons[index % pointIcons.length];
            return (
              <li key={point.number} className="group/item relative flex flex-col items-center">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#ce9d8a] bg-[#f5e2d8] font-display text-base font-semibold text-terracotta-deep shadow-[0_5px_15px_rgba(75,45,35,0.08)] transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out group-hover/item:scale-110 group-hover/item:-rotate-3 group-hover/item:border-[#8c5a4a] group-hover/item:bg-[#8c5a4a] group-hover/item:text-white group-hover/item:shadow-[0_0_0_6px_rgba(202,149,133,0.16),0_12px_24px_-10px_rgba(75,45,35,0.45)] motion-reduce:transition-none">
                  {point.number}
                </span>
                  <div className="group/card mt-5 flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-[#ead9d1] bg-white/90 p-5 shadow-[0_15px_40px_rgba(75,45,35,0.06)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out group-hover/item:-translate-y-1.5 group-hover/item:border-[#c98e78] group-hover/item:bg-[linear-gradient(145deg,#fffdfa,#f9eee8)] group-hover/item:shadow-[0_20px_38px_-24px_rgba(74,45,36,0.24)] motion-reduce:transition-none sm:p-6">
                  <div className="relative mb-4 flex h-36 items-center justify-center overflow-hidden rounded-[1.15rem] bg-linear-to-br from-[#f9eee8] via-[#f7e5dc] to-[#f4eee2] sm:h-40">
                    <span aria-hidden="true" className="absolute -right-6 -top-9 size-32 rounded-full border border-[#d8aa98]/35" />
                    <Image src={`/images/services/normal-birth-comfort-${pointArtwork[index]}.webp`} alt="" width={320} height={320} sizes="(min-width: 1280px) 300px, (min-width: 640px) 40vw, 90vw" className="relative z-10 h-full w-full object-contain p-2 mix-blend-multiply transition-transform duration-500 group-hover/card:scale-110 motion-reduce:transition-none" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/80 bg-white/75 px-3 py-1 font-body text-xs font-semibold tracking-[0.12em] text-terracotta-deep backdrop-blur-sm">{point.number}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-terracotta-deep transition-colors duration-300 group-hover/card:text-terracotta-deep" strokeWidth={1.8} />
                    <h3 className="font-display text-sm! leading-[1.3] font-semibold tracking-[var(--tracking-tight)] text-ink transition-colors duration-300 group-hover/card:!text-ink sm:text-base!">{point.title.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 group-hover/card:text-ink-soft">{point.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </NaturalBirthReveal>
    </section>
  );
}
