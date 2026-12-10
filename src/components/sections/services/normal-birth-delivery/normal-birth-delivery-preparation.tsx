import { Activity, Baby, ClipboardCheck, ClipboardList, Footprints, HeartHandshake, Hospital, MessagesSquare, Shuffle, Stethoscope, Users, Wind } from "@/components/ui/lucide";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { normalBirthPreparation } from "@/content/normal-birth-delivery-landing-content";

const groupIcons = [Stethoscope, Footprints, Users] as const;
const topicIcons = {
  "Reviewing Your Pregnancy": ClipboardList,
  "Discussing Your Birth Options": MessagesSquare,
  "Choosing Your Delivery Facility": Hospital,
  "Movement & Physical Readiness": Footprints,
  "Understanding Labour": Activity,
  "Breathing & Relaxation": Wind,
  "Involving Your Birth Partner": HeartHandshake,
  "Understanding Your Preferences": ClipboardCheck,
  "Preparing for Changes": Shuffle,
} satisfies Record<(typeof normalBirthPreparation.groups)[number]["topics"][number]["title"], typeof Baby>;

export function NormalBirthPreparation() {
  const { eyebrow, heading, paragraphs, groups, closing, cta } = normalBirthPreparation;

  return (
    <section id="nbd-preparation" aria-labelledby="nbd-preparation-heading" className="relative isolate bg-paper section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/services/normal-birth-preparation-background-v1.webp')] bg-top-right bg-no-repeat bg-size-[auto_36rem] opacity-30 mask-[linear-gradient(to_bottom,black_16rem,transparent_36rem)] lg:bg-size-[100%_auto] lg:opacity-60 lg:mask-[linear-gradient(to_bottom,black_24rem,transparent_60rem)]"
      />
      <div className="container-birthwave">
        <div className="grid items-center gap-10 lg:grid-cols-[1.38fr_1fr] lg:gap-14">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="nbd-preparation-heading" className="mt-5 max-w-3xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
              {heading}
            </h2>
            <div className="mt-5 max-w-2xl space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>

          <figure className="relative isolate mx-3 before:absolute before:inset-0 before:-z-10 before:-rotate-6 before:rounded-[44%_30%_45%_25%] before:bg-terracotta/15 after:pointer-events-none after:absolute after:inset-0 after:rotate-6 after:rounded-[43%_24%_46%_26%] after:border after:border-terracotta/45">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[42%_25%_44%_26%]">
              <Image src="/images/services/normal-birth-preparation-portrait.webp" alt="Illustration of an expectant mother seated with her hands resting on her belly." fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
            </div>
            <span className="absolute -start-3 top-[18%] z-10 grid size-14 place-items-center rounded-full border-4 border-paper bg-[#f7dfd6] text-terracotta-deep sm:size-20">
              <Baby aria-hidden="true" className="size-7 sm:size-10" />
            </span>
          </figure>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {groups.map(({ title, topics }, index) => {
            const Icon = groupIcons[index];
            return (
              <article key={title} className="group relative isolate min-w-0 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-paper p-5 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[var(--ease-signature)] hover:-translate-y-2 hover:border-terracotta/70 hover:bg-[color-mix(in_srgb,var(--color-terracotta)_5%,white)] hover:shadow-[0_26px_44px_-22px_rgba(74,45,36,0.4),0_8px_18px_-12px_rgba(140,90,74,0.28)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent via-terracotta/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#f7e2dc] text-terracotta-deep transition-[transform,background-color,color,box-shadow] duration-500 ease-[var(--ease-signature)] group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-terracotta-deep group-hover:text-paper group-hover:shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-terracotta)_18%,transparent)] motion-reduce:transition-none sm:size-14">
                    <Icon aria-hidden="true" className="size-7 transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-105 motion-reduce:transition-none" />
                  </span>
                  <h3 className="text-[clamp(1.25rem,1.1rem+0.45vw,1.625rem)]! font-semibold leading-tight text-ink">{title}</h3>
                </div>
                <div className="mt-5 divide-y divide-[var(--color-border)]">
                  {topics.map(({ title: topicTitle, body }) => {
                    const TopicIcon = topicIcons[topicTitle];
                    return (
                      <div key={topicTitle} className="py-4 first:pt-0 last:pb-0">
                        <h4 className="flex items-start gap-2 text-base font-semibold text-ink">
                          <TopicIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-terracotta-deep" />
                          {topicTitle}
                        </h4>
                        <p className="mt-1.5 text-base leading-[var(--leading-relaxed)] text-ink-soft">{body}</p>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <div className="relative mt-8 grid items-center gap-5 overflow-hidden rounded-3xl bg-linear-to-r from-[#f9e7e0] to-[#f6d9cf] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:px-7 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-8">
          <Image src="/images/hero-artwork/birthwave-mother-cradling-baby-line-art-v1.png" alt="" width={120} height={120} className="h-24 w-24 object-contain mix-blend-multiply sm:h-32 sm:w-32" />
          <div className="sm:border-s sm:border-terracotta/60 sm:ps-6">
            <h3 className="max-w-2xl text-xl font-semibold leading-tight text-ink">{closing.title}</h3>
            <p className="mt-2 max-w-2xl text-base leading-[var(--leading-relaxed)] text-ink-soft">{closing.body}</p>
          </div>
          <div className="sm:col-start-2 xl:col-start-3">
            <Button href={cta.href} variant="primary" className="max-w-full rounded-full whitespace-normal">{cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
