"use client";

/**
 * Defers heavy motion/WebGL chunks until the browser is idle or the
 * visitor starts scrolling, and skips them when reduced motion is enabled.
 */
export function scheduleAfterInteractive(callback: () => void): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  let ran = false;
  let idleId: number | undefined;
  let timerId: number | undefined;

  const cleanup = () => {
    window.removeEventListener("scroll", run);
    window.removeEventListener("wheel", run);
    window.removeEventListener("touchmove", run);
    window.removeEventListener("keydown", onKey);
    if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(idleId);
    }
    if (timerId !== undefined) window.clearTimeout(timerId);
  };

  const run = () => {
    if (ran) return;
    ran = true;
    cleanup();
    callback();
  };

  const onKey = (event: KeyboardEvent) => {
    if (
      event.key === "ArrowDown" ||
      event.key === "PageDown" ||
      event.key === "End" ||
      event.key === " "
    ) {
      run();
    }
  };

  window.addEventListener("scroll", run, { passive: true, once: true });
  window.addEventListener("wheel", run, { passive: true, once: true });
  window.addEventListener("touchmove", run, { passive: true, once: true });
  window.addEventListener("keydown", onKey);

  if (window.scrollY > 2) {
    run();
  } else if (typeof window.requestIdleCallback === "function") {
    idleId = window.requestIdleCallback(run, { timeout: 1200 });
  } else {
    timerId = window.setTimeout(run, 150);
  }

  return cleanup;
}
