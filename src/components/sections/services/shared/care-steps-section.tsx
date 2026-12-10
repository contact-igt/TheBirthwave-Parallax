import type { LucideIcon } from "@/components/ui/lucide";
import Image from "next/image";
import type { ReactNode } from "react";

type CareStepsSectionProps = {
  id: string;
  eyebrow: string;
  heading: string;
  intro: string;
  steps: readonly { number: string; title: string; body: string; icon: LucideIcon }[];
  decorateLastStep?: boolean;
  lastStepIllustration?: string;
  cardClassName?: string;
  children?: ReactNode;
};

export function CareStepsSection({
  id,
  eyebrow,
  heading,
  intro,
  steps,
  decorateLastStep = false,
  lastStepIllustration,
  cardClassName = "bg-paper",
  children,
}: CareStepsSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="relative isolate overflow-hidden scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[38rem] bg-[url('/images/services/normal-birth-consultation-background-v1.webp')] bg-top bg-no-repeat bg-size-[auto_38rem] opacity-30 mask-[linear-gradient(to_bottom,black_45%,transparent)] lg:max-h-[64rem] lg:bg-size-[100%_auto] lg:opacity-60"
      />
      <div aria-hidden="true" className="pointer-events-none absolute end-0 top-10 -z-10 hidden size-64 rounded-[50%_20%_30%_55%] bg-terracotta/10 lg:block">
        <Image src="/images/hero-artwork/birthwave-mother-cradling-baby-line-art-v1.png" alt="" fill sizes="256px" className="object-contain p-6 mix-blend-multiply" />
      </div>

      <div className="container-birthwave">
        <header className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={headingId} className="mt-4 text-balance text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">{heading}</h2>
          <p className="mx-auto mt-5 max-w-[65ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{intro}</p>
        </header>

        <ol role="list" className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2">
          {steps.map(({ number, title, body, icon: Icon }, index) => {
            const isLastStep = index === steps.length - 1;
            const illustration = isLastStep ? lastStepIllustration : undefined;
            return (
              <li key={number} className={`group relative isolate grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-3xl border border-terracotta/20 p-4 shadow-sm transition-[transform,border-color,box-shadow,background-color] duration-300 ease-[var(--ease-signature)] last:lg:col-span-2 motion-reduce:transition-none sm:gap-6 sm:p-6 ${cardClassName} ${index % 2 === 0 ? "" : "lg:[--care-step-wash:var(--color-paper-dim)]"} hover:-translate-y-1 hover:border-terracotta/45 hover:shadow-[0_18px_34px_-24px_rgba(74,45,36,0.34)] focus-within:-translate-y-1 focus-within:border-terracotta/45 focus-within:shadow-[0_18px_34px_-24px_rgba(74,45,36,0.34)] motion-reduce:hover:transform-none motion-reduce:focus-within:transform-none`}>
                <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f8dfd7] text-terracotta-deep transition-[transform,background-color,color,box-shadow] duration-300 ease-[var(--ease-signature)] group-hover:scale-105 group-hover:bg-terracotta-deep group-hover:text-paper group-hover:shadow-[0_0_0_5px_rgba(202,149,133,0.16)] group-focus-within:scale-105 group-focus-within:bg-terracotta-deep group-focus-within:text-paper group-focus-within:shadow-[0_0_0_5px_rgba(202,149,133,0.16)] motion-reduce:transition-none motion-reduce:group-hover:transform-none motion-reduce:group-focus-within:transform-none sm:size-20">
                  <Icon aria-hidden="true" className="size-6 sm:size-10" />
                </div>
                <div className={`min-w-0 sm:border-s sm:border-terracotta/30 sm:ps-5 ${illustration ? "lg:pe-56 xl:pe-72" : ""}`}>
                  <h3 className="text-[clamp(1.125rem,1rem+0.45vw,1.5rem)]! font-semibold leading-tight text-ink transition-colors duration-300 group-hover:text-terracotta-deep group-focus-within:text-terracotta-deep group-hover:text-paper! group-focus-within:text-paper! motion-reduce:transition-none">Step {number} &mdash; {title}</h3>
                  <p className="mt-2 max-w-[56ch] text-base leading-[var(--leading-relaxed)] text-ink-soft transition-colors duration-300 group-hover:text-paper/85 group-focus-within:text-paper/85 motion-reduce:transition-none">{body}</p>
                </div>
                {illustration ? (
                  <div className="relative col-start-2 h-24 w-full max-w-48 justify-self-end lg:pointer-events-none lg:absolute lg:inset-y-3 lg:end-6 lg:h-auto lg:w-48 xl:w-64 xl:max-w-none">
                    <Image src={illustration} alt="" fill sizes="(min-width: 1280px) 256px, 192px" className="object-contain object-right" />
                  </div>
                ) : decorateLastStep && isLastStep && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden w-[46%] bg-[url('/images/services/normal-birth-consultation-next-steps.webp')] bg-contain bg-right-bottom bg-no-repeat xl:block" />
                )}
              </li>
            );
          })}
        </ol>

        {children}
      </div>
    </section>
  );
}
