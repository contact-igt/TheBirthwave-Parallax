import Image from "next/image";
import { Baby, CalendarCheck, CalendarClock, CalendarDays, ClipboardList, FileText, HeartPulse, Info, ShieldCheck, Stethoscope } from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { newbornVaccination } from "@/content/pages/newborn-pediatric-care";

const topicIcons = [ShieldCheck, FileText, CalendarClock, HeartPulse, Stethoscope];
const milestoneIcons = [Baby, CalendarDays, CalendarClock, CalendarCheck, ShieldCheck];
const cardHeadingSize = "text-[clamp(1.375rem,1.2rem+0.55vw,1.75rem)]! leading-tight!";
const topicHeadingSize = "text-[clamp(1.1875rem,1.08rem+0.4vw,1.375rem)]! leading-tight!";

export function NewbornVaccination() {
  return (
    <section
      id="newborn-vaccination"
      aria-labelledby="newborn-vaccination-heading"
      className="relative isolate scroll-mt-[var(--header-height)] bg-paper section-pad"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[url('/images/services/newborn-vaccination-background-v1.webp')] bg-cover bg-top-right opacity-65 [mask-image:linear-gradient(black_30%,transparent)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80 scale-y-[-1] bg-[url('/images/services/newborn-vaccination-background-v1.webp')] bg-cover bg-top-right opacity-60 [mask-image:linear-gradient(black_25%,transparent)] sm:h-96"
      />
      <div className="container-birthwave">
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-2xl">
            <p className="eyebrow">{newbornVaccination.eyebrow}</p>
            <h2 id="newborn-vaccination-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
              {newbornVaccination.heading}
            </h2>
            <div className="mt-5 max-w-[60ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {newbornVaccination.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <figure className="relative aspect-[16/10] max-h-96 w-full overflow-hidden rounded-tr-panel rounded-tl-md rounded-br-md rounded-bl-md border border-[var(--color-border)] bg-paper-dim">
            <Image
              src="/images/clinic/consultation2.webp"
              alt="A clinician speaking with visitors across a desk at The BirthWave."
              fill
              sizes="(max-width: 1023px) 92vw, 45vw"
              className="object-cover object-[50%_48%]"
            />
          </figure>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-2 lg:gap-8">
          <div className="min-w-0 overflow-hidden rounded-md border border-[var(--color-border)] bg-paper shadow-sm lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-0">
            <h3 className={`flex items-center gap-3 border-b border-[var(--color-border)] bg-paper-dim px-5 py-5 text-ink sm:px-7 ${cardHeadingSize}`}>
              <ClipboardList aria-hidden="true" className="size-6 shrink-0 text-terracotta-deep" />
              <span className="min-w-0 text-pretty">{newbornVaccination.topicsHeading}</span>
            </h3>
            <dl className="divide-y divide-[var(--color-border)] px-5 sm:px-7">
              {newbornVaccination.topics.map(({ title, body }, index) => {
                const Icon = topicIcons[index] ?? ClipboardList;
                return (
                  <div key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 py-4">
                    <dt className={`col-span-2 grid grid-cols-subgrid items-center font-semibold text-ink ${topicHeadingSize}`}>
                      <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-paper-dim text-terracotta-deep">
                        <Icon className="size-5" strokeWidth={1.85} />
                      </span>
                      <span>{title}</span>
                    </dt>
                    <dd className="col-start-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">{body}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="min-w-0 overflow-hidden rounded-md border border-[var(--color-border)] bg-paper shadow-sm lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-0">
            <h3 className={`flex items-center gap-3 border-b border-[var(--color-border)] bg-[var(--newborn-sky-wash)] px-5 py-5 text-ink sm:px-7 ${cardHeadingSize}`}>
              <CalendarDays aria-hidden="true" className="size-6 shrink-0 text-terracotta-deep" />
              <span className="min-w-0 text-pretty">{newbornVaccination.scheduleHeading}</span>
            </h3>
            <div className="px-5 pb-5 sm:px-7 sm:pb-7">
              <div className="mt-3 space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {newbornVaccination.scheduleIntro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <ol role="list" className="mt-5 list-none">
                {newbornVaccination.milestones.map(({ age, body }, index) => {
                  const Icon = milestoneIcons[index] ?? CalendarDays;
                  return (
                    <li key={age} className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-3 pb-4 last:pb-0">
                      <span aria-hidden="true" className="absolute top-5 -bottom-5 left-5 border-l border-terracotta group-last:hidden" />
                      <span aria-hidden="true" className="relative grid size-10 place-items-center rounded-full border border-[var(--color-border)] bg-[var(--newborn-sky-wash)] text-terracotta-deep">
                        <Icon className="size-5" strokeWidth={1.85} />
                      </span>
                      <div className="pt-1.5">
                        <h4 className={`font-semibold text-ink ${topicHeadingSize}`}>{age}</h4>
                        <p className="mt-1 text-base leading-[var(--leading-relaxed)] text-ink-soft">{body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-5 flex items-start gap-3 rounded-sm bg-[var(--newborn-sky-wash)] px-4 py-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-terracotta-deep" strokeWidth={1.85} />
                <span>{newbornVaccination.scheduleNote}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-5 rounded-md border border-[var(--color-border)] border-l-4 border-l-terracotta-deep bg-paper-dim px-5 py-6 sm:px-8 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-xl! leading-tight! text-ink sm:text-2xl!">{newbornVaccination.closingHeading}</h3>
            <p className="mt-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">{newbornVaccination.closingBody}</p>
            <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-soft italic">{newbornVaccination.availabilityNote}</p>
          </div>
          <Button href={newbornVaccination.cta.href} className="max-w-full xl:shrink-0">{newbornVaccination.cta.label}</Button>
        </div>
      </div>
    </section>
  );
}
