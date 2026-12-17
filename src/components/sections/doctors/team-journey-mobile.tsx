"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import { doctorsDirectoryRoster as doctors, hasDoctorProfilePage, type TeamCategory } from "@/content/doctors-content";
import { useReducedMotion } from "@/motion/reduced-motion";
import styles from "./doctors-refinements.module.css";

/**
 * Phone version of the team journey: vertical scrolling moves one doctor at a
 * time sideways. Uses a CSS `sticky` stage (not a GSAP pin), which stays steady
 * on touch devices while the browser toolbar shows and hides.
 *
 * Each card is deliberately compact so it fits one screen; the full details
 * stay on the doctor's own profile page. If a card still doesn't fit (very
 * large text, very short screen), `onFitChange(false)` switches the page back
 * to the vertical directory.
 */

/** Vertical scroll spent on each doctor, in svh. */
const SCROLL_PER_DOCTOR = 70;
/** Share of each step, at both ends, where the card rests centred. */
const HOLD = 0.2;

const CATEGORY_LABELS: Record<TeamCategory, string> = {
  founder: "Founder",
  medical: "Medical & Clinical Team",
  allied: "Allied Care Team",
};

/** Scroll progress (0–1) → track position in cards, with a rest at each card. */
function cardPosition(progress: number) {
  const raw = progress * (doctors.length - 1);
  const step = Math.floor(raw);
  const t = Math.min(1, Math.max(0, (raw - step - HOLD) / (1 - 2 * HOLD)));
  return step + t * t * (3 - 2 * t);
}

export function TeamJourneyMobile({ onFitChange }: { onFitChange: (fits: boolean) => void }) {
  const reducedMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // Portraits next to the active card load ahead of time, but only once the
  // stage is actually near the screen (never while this layout is hidden).
  const [near, setNear] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (reducedMotion || !wrap || !stage || !track) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const total = wrap.offsetHeight - stage.offsetHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
      const position = cardPosition(progress);
      track.style.transform = `translate3d(${(-position * 100).toFixed(3)}%, 0, 0)`;
      setActiveIndex(Math.round(position));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      // Hidden (display:none) stages measure 0 and say nothing about fit.
      if (stage.clientHeight === 0) return;
      const overflows = Array.from(track.children).some((slide) => {
        const style = getComputedStyle(slide);
        const available = slide.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
        const card = slide.firstElementChild as HTMLElement | null;
        return Boolean(card && card.offsetHeight > available + 1);
      });
      onFitChange(!overflows);
      onScroll();
    };

    // Keyboard and screen-reader focus brings its own card on screen.
    const onFocusIn = (event: FocusEvent) => {
      const slide = (event.target as HTMLElement).closest("[data-team-slide]");
      const index = slide ? Array.from(track.children).indexOf(slide) : -1;
      if (index === -1) return;
      const total = wrap.offsetHeight - stage.offsetHeight;
      const top = wrap.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (index / (doctors.length - 1)) * total });
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);
    for (const slide of track.children) {
      if (slide.firstElementChild) resizeObserver.observe(slide.firstElementChild);
    }
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "50% 0px" },
    );
    nearObserver.observe(wrap);
    measure();

    window.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("focusin", onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      nearObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      track.removeEventListener("focusin", onFocusIn);
    };
  }, [reducedMotion, onFitChange]);

  return (
    <div ref={wrapRef} style={{ height: `${100 + (doctors.length - 1) * SCROLL_PER_DOCTOR}svh` }}>
      <h2 className="sr-only">Our care team</h2>
      <div ref={stageRef} className="sticky top-0 h-svh w-full overflow-clip">
        <a
          href="#who-can-support-your-care"
          className="sr-only focus:not-sr-only focus:absolute focus:top-[var(--header-height)] focus:left-4 focus:z-30 focus:bg-paper focus:px-3 focus:py-1.5"
        >
          Skip team presentation
        </a>

        <div ref={trackRef} className="flex h-full will-change-transform">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.slug}
              data-team-slide
              className="flex h-full w-full shrink-0 flex-col items-center justify-center px-5 pt-[calc(var(--header-height)+0.5rem)] pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))]"
            >
              <article className="flex w-full max-w-sm flex-col items-center text-center">
                <div className="w-[min(60vw,24svh)] [@media(max-height:740px)]:w-[18svh]">
                  <PortraitPlaceholder
                    photo={doctor.photo}
                    index={index}
                    corner={index % 2 === 0 ? "tr" : "tl"}
                    className="w-full"
                    objectPosition={doctor.photoPosition}
                    sizes="60vw"
                    loading={near && Math.abs(index - activeIndex) <= 1 ? "eager" : "lazy"}
                  />
                </div>

                <p className="mt-4 font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
                  {CATEGORY_LABELS[doctor.team]}
                </p>
                <h3 className="mt-1.5 text-[1.5rem] leading-[1.15] font-semibold text-ink">{doctor.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{doctor.role}</p>
                {doctor.credentials ? (
                  <p className="mt-1 text-sm font-medium text-terracotta-deep">{doctor.credentials}</p>
                ) : null}
                {doctor.experience ? (
                  <p className="mt-1 font-body text-xs font-medium text-ink-soft">Experience: {doctor.experience}</p>
                ) : null}
                {doctor.description ? (
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft [@media(max-height:740px)]:line-clamp-2 [@media(max-height:640px)]:!hidden">{doctor.description}</p>
                ) : null}

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                  <Button href="/contact#contact-form" variant="primary" className={styles.bookButton}>
                    Book a Consultation
                  </Button>
                  {hasDoctorProfilePage(doctor.slug) ? (
                    <Link
                      href={`/doctors/${doctor.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 font-body text-sm font-semibold text-ink"
                    >
                      <span className="border-b border-current/40 pb-0.5">View Full Profile</span>
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  ) : null}
                </div>
              </article>
            </div>
          ))}
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] text-center font-display text-xs font-semibold tracking-[var(--tracking-wider)] text-ink-soft tabular-nums"
        >
          {String(activeIndex + 1).padStart(2, "0")} / {String(doctors.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
