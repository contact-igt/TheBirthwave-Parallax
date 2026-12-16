import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { DotFieldRegion } from "@/components/layout/dot-field-region";
import { ServiceFaqSection } from "../shared/service-faq-section";
import { ServiceRelatedCare } from "../shared/service-related-care";
import { normalBirthImagery } from "@/content/normal-birth-delivery-imagery";
import { Activity, Baby, ClipboardCheck, HeartHandshake, ShieldCheck } from "@/components/ui/lucide";
import {
  caesareanBirthClinician,
  caesareanBirthConsiderations,
  caesareanBirthConsultation,
  caesareanBirthDuring,
  caesareanBirthFaq,
  caesareanBirthHero,
  caesareanBirthImagery,
  caesareanBirthPreferences,
  caesareanBirthPreparation,
  caesareanBirthRecovery,
  caesareanBirthRelatedCare,
  caesareanBirthUnderstanding,
} from "@/content/pages/caesarean-birth";
import { CaesareanBirthReveal } from "./caesarean-birth-reveal";

type Item = { title: string; body: string };

const sectionBase = "relative isolate overflow-hidden section-pad border-t border-[var(--color-border)]";
const headingClass = "mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink";

function BackgroundArtwork({ src, position = "center", wash = 0.72 }: { src: string; position?: string; wash?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 bg-cover bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(180deg, color-mix(in srgb, var(--color-paper) ${Math.round(wash * 100)}%, transparent), color-mix(in srgb, var(--color-paper) ${Math.round((wash + 0.08) * 100)}%, transparent)), url("${src}")`,
        backgroundPosition: position,
      }}
    />
  );
}

function SectionHeader({ id, eyebrow, heading, intro }: { id: string; eyebrow: string; heading: string; intro?: string }) {
  return (
    <header className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className={headingClass}>{heading}</h2>
      {intro ? <p className="mt-4 text-base leading-[var(--leading-relaxed)] text-ink-soft sm:text-lg">{intro}</p> : null}
    </header>
  );
}

function NumberedRows({ items }: { items: readonly Item[] }) {
  return (
    <div className="mt-10 grid gap-3">
      {items.map((item, index) => (
        <article
          key={item.title}
          className="group relative grid gap-4 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white/75 p-5 shadow-[0_8px_24px_-22px_rgba(65,40,30,0.35)] transition-[transform,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-terracotta/55 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_14%,var(--color-paper))] focus-within:border-terracotta/55 focus-within:bg-[color-mix(in_srgb,var(--color-terracotta)_14%,var(--color-paper))] motion-reduce:transform-none motion-reduce:transition-none sm:grid-cols-[3.25rem_1fr] sm:gap-5 sm:p-6"
        >
          <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-terracotta)_12%,white)] font-display text-sm font-semibold tabular-nums tracking-[0.12em] text-terracotta-deep transition-[background-color,color,transform] duration-300 group-hover:scale-105 group-hover:bg-paper group-hover:text-terracotta-deep group-focus-within:bg-paper group-focus-within:text-terracotta-deep motion-reduce:transform-none motion-reduce:transition-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="text-xl font-semibold leading-snug text-ink transition-colors duration-300 motion-reduce:transition-none">{item.title}</h3>
            <p className="mt-2 max-w-2xl text-base leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 motion-reduce:transition-none">{item.body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function FactorGrid({ items }: { items: readonly Item[] }) {
  const icons = [Baby, ShieldCheck, Activity, ClipboardCheck, HeartHandshake];
  return (
    <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-5">
      {items.map((item, index) => {
        const Icon = icons[index % icons.length];
        const placement = items.length === 5 && index === 3
          ? "lg:col-span-2 lg:col-start-2"
          : items.length === 5 && index === 4
            ? "lg:col-span-2 lg:col-start-4"
            : "lg:col-span-2";
        return (
        <article key={item.title} className={`caesarean-factor-card group relative flex min-h-72 flex-col items-center rounded-[1.75rem] border border-[color-mix(in_srgb,var(--color-terracotta)_22%,var(--color-border))] bg-white/90 px-6 pb-7 pt-16 text-center shadow-[0_18px_44px_-34px_rgba(65,40,30,0.42)] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:border-terracotta/55 hover:bg-white hover:shadow-[0_28px_54px_-34px_rgba(65,40,30,0.48)] motion-reduce:transform-none motion-reduce:transition-none ${placement}`}>
          <div aria-hidden="true" className="caesarean-factor-icon absolute -top-10 left-1/2 grid size-[5.25rem] -translate-x-1/2 place-items-center rounded-full border-[6px] border-white bg-[linear-gradient(145deg,color-mix(in_srgb,var(--color-paper)_82%,white),color-mix(in_srgb,var(--color-terracotta)_16%,white))] text-terracotta-deep shadow-[0_12px_28px_-14px_rgba(65,40,30,0.46)] transition-[background-color,transform,box-shadow] duration-300 group-hover:scale-110 group-hover:shadow-[0_16px_30px_-12px_rgba(65,40,30,0.5)] motion-reduce:transform-none motion-reduce:transition-none">
            <Icon className="caesarean-factor-icon-svg size-8" size={32} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <span aria-hidden="true" className="absolute right-[calc(50%-3.75rem)] top-[-2.5rem] grid size-8 place-items-center rounded-full border-2 border-white bg-terracotta-deep font-body text-xs font-semibold text-paper shadow-[0_4px_12px_-5px_rgba(65,40,30,0.55)]">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="text-[0.9375rem] font-semibold leading-snug text-ink sm:text-base">{item.title}</h3>
          <span aria-hidden="true" className="my-4 h-1 w-12 rounded-full bg-terracotta-deep/80 transition-[width] duration-300 group-hover:w-20 motion-reduce:transition-none" />
          <p className="text-sm leading-[var(--leading-relaxed)] text-ink-soft sm:text-base">{item.body}</p>
        </article>
        );
      })}
    </div>
  );
}

export function CaesareanBirthUnderstanding() {
  const data = caesareanBirthUnderstanding;
  return (
    <section id="caesarean-understanding" aria-labelledby="caesarean-understanding-heading" className={`${sectionBase} bg-paper`}>
      <BackgroundArtwork src={caesareanBirthImagery.backgrounds.understanding} position="center 20%" />
      <CaesareanBirthReveal className="container-birthwave relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeader id="caesarean-understanding-heading" eyebrow={data.eyebrow} heading={data.heading} />
            <figure className="relative mt-8 aspect-[4/3] overflow-hidden rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs border border-[var(--color-border)] bg-paper shadow-sm">
              <Image
                src="/images/blog/png-exports/image-2-abdominal-examination-web.png"
                alt="A clinician performs an abdominal examination during a pregnancy assessment."
                fill
                sizes="(max-width: 1023px) 90vw, 44vw"
                className="object-cover"
                style={{ objectPosition: "50% 50%" }}
              />
            </figure>
          </div>
          <div>
            <div className="space-y-3 text-lg leading-[var(--leading-relaxed)] text-ink-soft">
              {data.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <NumberedRows items={data.items} />
            <p className="mt-8 border-l-2 border-terracotta pl-4 text-sm leading-[var(--leading-relaxed)] text-ink-soft">{data.note}</p>
          </div>
        </div>
      </CaesareanBirthReveal>
    </section>
  );
}

export function CaesareanBirthConsiderations() {
  const data = caesareanBirthConsiderations;
  return (
    <section id="caesarean-considerations" aria-labelledby="caesarean-considerations-heading" className={`${sectionBase} bg-paper-dim/25`}>
      <BackgroundArtwork src={caesareanBirthImagery.backgrounds.considerations} position="center" wash={0.12} />
      <CaesareanBirthReveal className="container-birthwave relative z-10">
        <SectionHeader id="caesarean-considerations-heading" eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />
        <FactorGrid items={data.items} />
        <p className="mt-8 max-w-2xl text-sm leading-[var(--leading-relaxed)] text-ink-soft">{data.note}</p>
      </CaesareanBirthReveal>
    </section>
  );
}

export function CaesareanBirthPreparation() {
  const data = caesareanBirthPreparation;
  return (
    <section id="caesarean-preparation" aria-labelledby="caesarean-preparation-heading" className={`${sectionBase} bg-paper`}>
      <BackgroundArtwork src={caesareanBirthImagery.backgrounds.preparation} position="center" wash={0.3} />
      <CaesareanBirthReveal className="container-birthwave relative z-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeader id="caesarean-preparation-heading" eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs border border-[var(--color-border)] shadow-sm">
            <Image src="/images/about/care2.JPG" alt="A maternity care professional speaking with a patient." fill sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover" style={{ objectPosition: "50% 35%" }} />
          </div>
        </div>
        <div>
          <NumberedRows items={data.items} />
          <p className="mt-8 border-l-2 border-terracotta pl-4 text-sm leading-[var(--leading-relaxed)] text-ink-soft">{data.note}</p>
        </div>
      </CaesareanBirthReveal>
    </section>
  );
}

export function CaesareanBirthDuring() {
  const data = caesareanBirthDuring;
  return (
    <section id="caesarean-during" aria-labelledby="caesarean-during-heading" className={`${sectionBase} bg-[color-mix(in_srgb,var(--color-sky)_10%,var(--color-paper))]`}>
      <BackgroundArtwork src={caesareanBirthImagery.backgrounds.during} position="center 35%" />
      <CaesareanBirthReveal className="container-birthwave relative z-10">
        <SectionHeader id="caesarean-during-heading" eyebrow={data.eyebrow} heading={data.heading} />
        <NumberedRows items={data.items} />
        <p className="mt-8 max-w-2xl text-sm leading-[var(--leading-relaxed)] text-ink-soft">{data.note}</p>
      </CaesareanBirthReveal>
    </section>
  );
}

export function CaesareanBirthPreferences() {
  const data = caesareanBirthPreferences;
  return (
    <section id="caesarean-preferences" aria-labelledby="caesarean-preferences-heading" className={`${sectionBase} bg-paper`}>
      <BackgroundArtwork src={caesareanBirthImagery.backgrounds.preferences} position="center" wash={0.3} />
      <CaesareanBirthReveal className="container-birthwave relative z-10">
        <SectionHeader id="caesarean-preferences-heading" eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />
        <FactorGrid items={data.items} />
        <p className="mt-8 max-w-2xl text-sm leading-[var(--leading-relaxed)] text-ink-soft">{data.note}</p>
      </CaesareanBirthReveal>
    </section>
  );
}

export function CaesareanBirthRecovery() {
  const data = caesareanBirthRecovery;
  return (
    <section id="caesarean-recovery" aria-labelledby="caesarean-recovery-heading" className={`${sectionBase} bg-[color-mix(in_srgb,var(--color-coral)_10%,var(--color-paper))]`}>
      <BackgroundArtwork src={caesareanBirthImagery.backgrounds.recovery} position="center 25%" />
      <CaesareanBirthReveal className="container-birthwave relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <SectionHeader id="caesarean-recovery-heading" eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-tl-panel rounded-tr-xs rounded-br-xs rounded-bl-xs border border-[var(--color-border)] shadow-sm">
              <Image src="/images/banner/image9.jpg.jpeg" alt="A clinician supporting a patient during Caesarean birth recovery." fill sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover" style={{ objectPosition: "50% 35%" }} />
            </div>
          </div>
          <div>
            <NumberedRows items={data.items} />
            <div className="mt-8 rounded-sm border border-[color-mix(in_srgb,var(--color-terracotta)_35%,transparent)] bg-paper/75 p-5 sm:p-6">
              <p className="text-sm leading-[var(--leading-relaxed)] text-ink">{data.riskNote}</p>
            </div>
            <div className="mt-8">
              <Button href={data.cta.href}>{data.cta.label.replace(/\s*↗$/, "")}</Button>
            </div>
          </div>
        </div>
      </CaesareanBirthReveal>
    </section>
  );
}

export function CaesareanBirthConsultation() {
  const data = caesareanBirthConsultation;
  return (
    <section id="caesarean-consultation" aria-labelledby="caesarean-consultation-heading" className={`${sectionBase} bg-paper`}>
      <BackgroundArtwork src={caesareanBirthImagery.backgrounds.consultation} position="center" />
      <CaesareanBirthReveal className="container-birthwave relative z-10 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeader id="caesarean-consultation-heading" eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs border border-[var(--color-border)] shadow-sm">
            <Image src="/images/clinic/consultation3.webp" alt="A maternity clinician discussing Caesarean birth options with a patient." fill sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover" style={{ objectPosition: "50% 35%" }} />
          </div>
        </div>
        <div>
          <NumberedRows items={data.items} />
          <div className="mt-8"><Button href={data.cta.href}>{data.cta.label.replace(/\s*↗$/, "")}</Button></div>
        </div>
      </CaesareanBirthReveal>
    </section>
  );
}

export function CaesareanBirthClinician() {
  const { doctor } = caesareanBirthClinician;
  return (
    <section id="caesarean-clinician" aria-labelledby="caesarean-clinician-heading" className={`${sectionBase} bg-paper-dim/60`}>
      <BackgroundArtwork src={caesareanBirthImagery.backgrounds.clinician} position="center" />
      <CaesareanBirthReveal className="container-birthwave relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-16">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-tl-panel rounded-tr-panel rounded-br-panel rounded-bl-sm border border-[var(--color-border)] bg-paper p-2.5 shadow-md">
              <div className="relative h-full w-full overflow-hidden rounded-tl-panel rounded-tr-panel rounded-br-panel rounded-bl-xs">
                <Image src={doctor.photo} alt={doctor.name} fill sizes="(max-width: 1023px) 90vw, 420px" className="object-cover" style={{ objectPosition: "50% 12%" }} />
              </div>
            </div>
            <div className="absolute -bottom-3 right-4 rounded-full border border-[var(--color-border)] bg-paper px-4 py-1.5 shadow-sm sm:right-6">
              <span className="font-body text-xs font-semibold tracking-wider text-terracotta-deep uppercase">{doctor.credentials}</span>
            </div>
          </div>
          <div className="max-w-xl">
            <SectionHeader id="caesarean-clinician-heading" eyebrow={caesareanBirthClinician.eyebrow} heading={caesareanBirthClinician.heading} />
            <div className="mt-6 border-l-2 border-terracotta pl-5">
              <h3 className="text-2xl font-semibold text-ink">{doctor.name}</h3>
              <p className="mt-1 font-body text-xs font-semibold tracking-wider text-terracotta-deep uppercase">{doctor.credentials}</p>
              <p className="mt-1 text-sm font-medium text-ink-soft">{doctor.role}</p>
              <span className="mt-2.5 inline-block rounded-xs bg-[color-mix(in_srgb,var(--color-coral)_14%,var(--color-paper))] px-2.5 py-1 text-xs font-semibold tracking-wide text-terracotta-deep">{doctor.specialty}</span>
            </div>
            <div className="mt-6 space-y-3.5 text-base leading-[var(--leading-relaxed)] text-ink-soft sm:text-lg">
              {doctor.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[var(--color-border)] pt-6">
              <Button href={doctor.primaryCta.href}>{doctor.primaryCta.label.replace(/\s*↗$/, "")}</Button>
              <CtaLink href={doctor.secondaryCta.href}>{doctor.secondaryCta.label.replace(/\s*↗$/, "")}</CtaLink>
            </div>
          </div>
        </div>
      </CaesareanBirthReveal>
    </section>
  );
}

export function CaesareanBirthFaq() {
  return (
    <DotFieldRegion>
      <ServiceFaqSection
        id="caesarean-faq"
        eyebrow={caesareanBirthFaq.eyebrow}
        heading={caesareanBirthFaq.heading}
        description={caesareanBirthHero.supportingHeadline}
        items={caesareanBirthFaq.items}
        media={normalBirthImagery.faq}
        mediaCaption="Clear answers can make birth planning feel more manageable."
      />
    </DotFieldRegion>
  );
}

export function CaesareanBirthRelatedCare() {
  return (
    <ServiceRelatedCare
      id="caesarean-related-care"
      eyebrow={caesareanBirthRelatedCare.eyebrow}
      heading={caesareanBirthRelatedCare.heading}
      services={caesareanBirthRelatedCare.services.map((service) => ({ ...service, title: service.title.replace(/\s*↗$/, "") }))}
      Reveal={CaesareanBirthReveal}
      carousel
    />
  );
}
