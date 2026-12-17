"use client";

import { useState } from "react";

export interface LiteYouTubeProps {
  id: string;
  title: string;
}

/**
 * Click-to-load 16:9 YouTube embed using youtube-nocookie.com and a static hqdefault
 * thumbnail so zero YouTube scripts, iframes, or preconnects load before interaction.
 */
export function LiteYouTube({ id, title }: LiteYouTubeProps) {
  const [activated, setActivated] = useState(false);
  const encodedId = encodeURIComponent(id);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-sm)] bg-ink">
      {activated ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodedId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="h-full w-full border-0"
        />
      ) : (
        <div className="relative h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${encodedId}/hqdefault.jpg`}
            alt={title}
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            aria-label={`Play video: ${title}`}
            onClick={() => setActivated(true)}
            className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-ink/25 transition-colors duration-[var(--duration-fast)] hover:bg-ink/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-paper)]"
          >
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-paper text-ink shadow-md transition-transform duration-[var(--duration-fast)] group-hover:scale-105">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ml-0.5 size-6"
              >
                <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z" />
              </svg>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
