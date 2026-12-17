import Image from "next/image";
import { awards, type Award } from "@/data/awards";
import { AwardsReveal } from "./awards-reveal";
import { cx } from "@/lib/cx";

const RECIPIENT_LINES: Record<string, string> = {
  "Dr. Santoshi Nandigam": "Dr. Santoshi Nandigam, MBBS, DNB (Obstetrics & Gynaecology), Founder",
};

function formatMonthYear(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function cityFromPlace(place: string): string {
  const parts = place.split(",").map((part) => part.trim()).filter(Boolean);
  return parts[parts.length - 1] ?? place;
}

function EventStarIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx("size-4 shrink-0", className)}
    >
      <path d="M12 2.5L14.4 8.6L20.9 9.2L16 13.5L17.4 19.9L12 16.5L6.6 19.9L8 13.5L3.1 9.2L9.6 8.6L12 2.5Z" />
    </svg>
  );
}

function AwardTitle({
  title,
  accentClassName = "text-terracotta-deep",
}: {
  title: string;
  accentClassName?: string;
}) {
  const prefix = "Change Maker";
  if (title.startsWith(prefix)) {
    const rest = title.slice(prefix.length);
    return (
      <>
        <span className={cx("font-serif italic font-medium", accentClassName)}>{prefix}</span>
        <span>{rest}</span>
      </>
    );
  }
  return title;
}

function AwardDetailChips({
  presenter,
  monthYear,
  city,
  dark = false,
}: {
  presenter: string;
  monthYear: string;
  city: string;
  dark?: boolean;
}) {
  const items = [
    { label: "Presented by", value: presenter },
    { label: "Date", value: monthYear },
    { label: "City", value: city },
  ];

  return (
    <dl className="mt-6 flex flex-wrap gap-2.5">
      {items.map((item) => (
        <div
          key={item.label}
          className={cx(
            "inline-flex items-baseline gap-1.5 rounded-full border px-3.5 py-1.5 font-body text-xs sm:text-sm",
            dark
              ? "border-paper/25 bg-paper/[0.08] text-paper"
              : "border-[var(--color-border)] bg-paper/90 text-ink",
          )}
        >
          <dt className={cx("font-semibold", dark ? "text-paper" : "text-ink")}>
            {item.label}:
          </dt>
          <dd className={dark ? "text-[#EFE1DB]" : "text-ink-soft"}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function AwardMediaLink({
  instagramUrl,
  presenter,
  dark = false,
}: {
  instagramUrl: string | null;
  presenter: string;
  dark?: boolean;
}) {
  if (!instagramUrl) return null;

  return (
    <div
      className={cx(
        "mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-5",
        dark ? "border-paper/15 text-paper" : "border-[var(--color-border)] text-terracotta-deep",
      )}
    >
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cx(
          "group inline-flex min-h-11 items-center gap-1.5 font-body text-sm font-semibold transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus-ring)]",
          dark
            ? "text-paper hover:text-[#E5BFB2]"
            : "text-terracotta-deep hover:text-ink",
        )}
      >
        <span className="border-b border-current/45 pb-0.5 group-hover:border-current">
          Watch the moment on Instagram
        </span>
        <span
          aria-hidden="true"
          className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      </a>
      <p
        className={cx(
          "font-body text-xs",
          dark ? "text-[#DFCBC3]" : "text-ink-soft",
        )}
      >
        Video: {presenter}
      </p>
    </div>
  );
}

function InlineAwardCard({ award }: { award: Award }) {
  const monthYear = formatMonthYear(award.date);
  const city = cityFromPlace(award.place);
  const recipientLine = RECIPIENT_LINES[award.recipient] ?? award.recipient;

  return (
    <article className="grid gap-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-paper p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,180px)] md:items-center">
      <div className="order-2 md:order-1">
        <p className="eyebrow flex items-center gap-2">
          <EventStarIcon className="text-terracotta-deep" />
          <span>{award.event}</span>
        </p>
        <h3 className="mt-2.5 font-display text-xl font-semibold text-ink sm:text-2xl">
          <AwardTitle title={award.title} />
        </h3>
        <p className="mt-2 font-body text-sm font-medium text-ink-soft">
          {recipientLine}
        </p>
        <AwardDetailChips presenter={award.presenter} monthYear={monthYear} city={city} />
        <AwardMediaLink instagramUrl={award.instagramUrl} presenter={award.presenter} />
      </div>

      {award.posterSrc ? (
        <div className="order-1 relative mx-auto w-full max-w-[200px] overflow-hidden rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs border border-[var(--color-border)] bg-paper-dim shadow-sm md:order-2 md:max-w-[180px]">
          <Image
            src={award.posterSrc}
            alt={award.posterAlt ?? award.title}
            width={720}
            height={900}
            sizes="200px"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-[50%_55%]"
          />
        </div>
      ) : null}
    </article>
  );
}

function ShowcaseAwardCard({ award }: { award: Award }) {
  const monthYear = formatMonthYear(award.date);
  const city = cityFromPlace(award.place);
  const recipientLine = RECIPIENT_LINES[award.recipient] ?? award.recipient;

  return (
    <article className="mt-5 grid gap-8 lg:mt-6 lg:grid-cols-[11fr_9fr] lg:items-center lg:gap-16">
      <div className="order-2 lg:order-1">
        <p className="eyebrow flex items-center gap-2.5 text-[#E5BFB2]">
          <EventStarIcon className="text-[#E5BFB2]" />
          <span>{award.event}</span>
        </p>

        <h3 className="mt-3 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.08] font-semibold tracking-[var(--tracking-tight)] text-paper">
          <AwardTitle title={award.title} accentClassName="text-[#E5BFB2]" />
        </h3>

        <p className="mt-3 font-body text-base font-medium text-paper sm:text-lg">
          {recipientLine}
        </p>

        <p className="mt-4 max-w-[54ch] font-body text-base leading-[var(--leading-relaxed)] text-[#EFE1DB] sm:text-lg">
          Dr. Santoshi Nandigam, founder of The Birthwave, received the Change Maker of the Year award at the South Indian Nakshatram Awards 2026, presented by SHE Awards (She India) in Chennai.
        </p>

        <AwardDetailChips presenter={award.presenter} monthYear={monthYear} city={city} dark />
        <AwardMediaLink instagramUrl={award.instagramUrl} presenter={award.presenter} dark />
      </div>

      {award.posterSrc ? (
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto w-full max-w-[360px] pr-3 pb-3 sm:max-w-[420px] sm:pr-4 sm:pb-4 lg:mr-0 lg:ml-auto lg:max-w-[440px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-0 bottom-0 left-3 rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs border border-[#E5BFB2]/30 sm:top-4 sm:left-4"
            />
            <div className="relative overflow-hidden rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs bg-ink shadow-[0_28px_60px_-16px_rgba(10,6,5,0.65)] ring-1 ring-paper/15">
              <Image
                src={award.posterSrc}
                alt={award.posterAlt ?? award.title}
                width={720}
                height={900}
                sizes="(max-width: 1023px) 90vw, 42vw"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-[50%_55%]"
              />
              <span className="absolute bottom-4 left-4 z-10 inline-flex items-center rounded-full border border-[var(--color-border)] bg-paper px-3.5 py-1.5 font-body text-xs font-semibold text-ink shadow-xs">
                {monthYear} · {city}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function AwardsSection({
  recipient,
  variant = "section",
  className,
}: {
  recipient?: string;
  variant?: "section" | "inline";
  className?: string;
}) {
  const items = recipient
    ? awards.filter((award) => award.recipient === recipient)
    : awards;

  if (items.length === 0) return null;

  const headingId = variant === "inline" ? "doctor-awards-heading" : "about-awards-heading";

  if (variant === "inline") {
    return (
      <section aria-labelledby={headingId} className={cx("mt-8", className)}>
        <h2 id={headingId} className="font-display text-lg font-semibold text-ink">
          Awards &amp; Recognition
        </h2>
        <div className="mt-4 space-y-5">
          {items.map((award) => (
            <InlineAwardCard key={`${award.title}-${award.date}`} award={award} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="awards-recognition"
      aria-labelledby={headingId}
      className={cx(
        "relative isolate w-full overflow-hidden py-16 md:py-24 [--color-focus-ring:var(--color-paper)] [--color-terracotta-deep:#E5BFB2] [--color-text:var(--color-paper)]",
        className,
      )}
      style={{
        backgroundColor: "var(--color-ink)",
        backgroundImage:
          "linear-gradient(135deg, #241A17 0%, #31231E 55%, #3C2A24 100%)",
      }}
    >
      {/* Subtle spotlight behind the photo — scaled down on 375px mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-10%] size-[16rem] -translate-y-1/2 rounded-full blur-3xl md:top-1/2 md:right-[4%] md:size-[34rem]"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-terracotta) 26%, transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 size-[14rem] rounded-full blur-3xl md:-bottom-24 md:-left-20 md:size-[24rem]"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-coral) 10%, transparent)",
        }}
      />

      <div className="container-birthwave relative z-10">
        <AwardsReveal>
          <p className="eyebrow text-[#E5BFB2]">Recognition</p>
          <h2 id={headingId} className="mt-2.5 text-h2 font-semibold text-paper">
            Awards &amp; Recognition
          </h2>
          <div className="space-y-10">
            {items.map((award) => (
              <ShowcaseAwardCard key={`${award.title}-${award.date}`} award={award} />
            ))}
          </div>
        </AwardsReveal>
      </div>
    </section>
  );
}
