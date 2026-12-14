import { getDoctorBySlug } from "@/content/doctors-content";
import { getServiceVideos } from "@/content/service-videos";
import { LiteYouTube } from "@/components/ui/lite-youtube";

function getPresenterCredit(presenterSlug?: string): string {
  if (!presenterSlug) return "The Birthwave Clinic";
  const doctor = getDoctorBySlug(presenterSlug);
  if (!doctor) return "The Birthwave Clinic";
  const suffix = doctor.credentials || doctor.role;
  return `${doctor.name} · ${suffix}`;
}

export function ServiceVideosSection({ slug }: { slug: string }) {
  const videos = getServiceVideos(slug);
  if (videos.length === 0) return null;

  const headingId = `${slug}-watch-and-learn-heading`;

  return (
    <section
      id="watch-and-learn"
      aria-labelledby={headingId}
      className="relative border-t border-[var(--color-border)] bg-paper section-pad"
    >
      <div className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">Video resources</p>
          <h2 id={headingId} className="mt-3 text-h2 font-semibold text-ink">
            Watch &amp; learn
          </h2>
          <p className="mt-3 font-body text-base leading-[var(--leading-relaxed)] text-ink-soft">
            Short explainers from our doctors on questions we hear often.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <article
              key={video.id}
              data-service-motion-card
              className="flex h-full flex-col rounded-[var(--radius-md)] border border-[var(--color-border)] bg-paper p-5 sm:p-6"
            >
              <LiteYouTube id={video.id} title={video.title} />
              <div className="mt-5 flex flex-1 flex-col">
                <h3 className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                  {video.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-[var(--leading-relaxed)] text-ink-soft">
                  {video.description}
                </p>
                <div className="mt-auto pt-4">
                  <p className="border-t border-[var(--color-border)] pt-3 font-body text-xs font-medium text-ink-soft">
                    {getPresenterCredit(video.presenterSlug)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 font-body text-xs text-ink-soft/80">
          These videos are for general education and are not a substitute for a consultation.
        </p>
      </div>
    </section>
  );
}
