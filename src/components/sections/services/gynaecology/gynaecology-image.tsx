import Image from "next/image";
import { gynaecologyImagery, type GynaecologyPlaceholderMedia } from "@/content/pages/gynaecology";
import { cx } from "@/lib/cx";

type GynaecologyImageKey = keyof typeof gynaecologyImagery;

const corners = {
  tr: "rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs",
  tl: "rounded-tl-panel rounded-tr-xs rounded-br-xs rounded-bl-xs",
  br: "rounded-br-panel rounded-tl-xs rounded-tr-xs rounded-bl-xs",
  bl: "rounded-bl-panel rounded-tl-xs rounded-tr-xs rounded-br-xs",
  none: "",
} as const;

/**
 * Placeholder-ready visual frame for the Gynaecology & Women's Wellness page.
 * Renders a built gradient panel when `src` is `null`, and seamlessly upgrades
 * to `next/image` once real photography is added to `gynaecologyImagery`.
 */
export function GynaecologyImage({
  imageKey,
  corner = "tr",
  aspect = "aspect-[4/5]",
  className,
  sizes = "(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 600px",
  priority = false,
}: {
  imageKey: GynaecologyImageKey;
  corner?: keyof typeof corners;
  aspect?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const image: GynaecologyPlaceholderMedia = gynaecologyImagery[imageKey];

  if (!image.src) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={cx("relative overflow-hidden bg-paper-dim", aspect, corners[corner], className)}
        style={{ backgroundImage: image.gradient }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.45),transparent_60%)]"
        />
        <p className="absolute right-4 bottom-4 left-4 w-fit max-w-[calc(100%-2rem)] rounded-xs bg-paper/90 px-3 py-1.5 font-body text-[0.6875rem] font-semibold tracking-[0.09em] text-ink-soft uppercase">
          {image.placeholderLabel}
        </p>
      </div>
    );
  }

  return (
    <div
      data-gynaecology-image={imageKey}
      className={cx("relative overflow-hidden bg-paper-dim", aspect, corners[corner], className)}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        className="h-full w-full object-cover"
        style={{ objectFit: "cover", ...(image.objectPosition ? { objectPosition: image.objectPosition } : {}) }}
      />
    </div>
  );
}
