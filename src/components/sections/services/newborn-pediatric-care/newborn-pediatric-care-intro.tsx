import { Button } from "@/components/ui/button";
import { newbornIntro } from "@/content/pages/newborn-pediatric-care";

export function NewbornIntro() {
  return (
    <section
      id="newborn-intro"
      aria-labelledby="newborn-intro-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-paper section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/services/newborn-early-days-background-v1.webp')] bg-size-[auto_65%] bg-bottom-left bg-no-repeat opacity-35 lg:bg-cover lg:opacity-55"
      />
      <div className="container-birthwave">
        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="max-w-xl">
            <p className="eyebrow">{newbornIntro.eyebrow}</p>
            <h2 id="newborn-intro-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-balance text-ink">
              {newbornIntro.heading}
            </h2>
            {newbornIntro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[52ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-tl-panel rounded-tr-xs rounded-br-xs rounded-bl-xs border border-[var(--color-border)] bg-paper/90 px-5 pt-6 pb-2 sm:px-8 sm:pt-8">
            <h3 className="text-xl font-semibold text-ink sm:text-2xl">{newbornIntro.questionsHeading}</h3>
            <dl className="mt-4 divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
              {newbornIntro.questions.map(({ question, answer }) => (
                <div key={question} className="py-4 sm:py-5">
                  <dt className="text-lg font-semibold text-ink">{question}</dt>
                  <dd className="mt-2 max-w-[60ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">
                    {answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-6 rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs border border-[var(--color-border)] border-l-4 border-l-terracotta-deep bg-paper px-5 py-7 shadow-sm sm:px-8 lg:mt-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold text-balance text-ink sm:text-2xl">{newbornIntro.closingHeading}</h3>
            <p className="mt-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">{newbornIntro.closingBody}</p>
          </div>
          <Button href={newbornIntro.cta.href} variant="primary" className="lg:shrink-0">
            {newbornIntro.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
