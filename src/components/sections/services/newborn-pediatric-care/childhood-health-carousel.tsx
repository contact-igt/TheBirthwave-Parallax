"use client";

import { Children, useSyncExternalStore, type ReactNode } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";

const desktopQuery = "(min-width: 1024px)";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const queries = [desktopQuery, reducedMotionQuery].map((query) => window.matchMedia(query));
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () => queries.forEach((query) => query.removeEventListener("change", onChange));
}

function getLayout() {
  if (window.matchMedia(desktopQuery).matches) return "grid";
  return window.matchMedia(reducedMotionQuery).matches ? "reduced-motion" : "carousel";
}

export function ChildhoodHealthCarousel({ children, titles }: { children: ReactNode; titles: readonly string[] }) {
  const layout = useSyncExternalStore(subscribe, getLayout, () => "grid");

  if (layout === "grid") {
    return <div className="mt-9 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">{children}</div>;
  }

  const canAutoplay = layout === "carousel";

  return (
    <div className="mt-9 min-w-0 [&_.slick-list]:pb-1">
      <Slider
        arrows={false}
        dots
        adaptiveHeight
        autoplay={canAutoplay}
        autoplaySpeed={8500}
        speed={canAutoplay ? 350 : 0}
        waitForAnimate={false}
        pauseOnFocus
        pauseOnHover
        pauseOnDotsHover
        dotsClass="mt-3 flex items-center justify-center [&_.slick-active_span]:bg-terracotta-deep"
        customPaging={(index) => (
          <button type="button" aria-label={`Show ${titles[index]}`} className="grid size-8 place-items-center rounded-full">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-terracotta-deep/35" />
          </button>
        )}
      >
        {Children.map(children, (card) => <div>{card}</div>)}
      </Slider>
    </div>
  );
}
