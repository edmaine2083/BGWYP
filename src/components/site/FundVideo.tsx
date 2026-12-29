import { FUND_VIDEO } from "@/config";

/** The "Fund the Pathway" appeal video, with English captions. Loads only when played. */
export function FundVideo() {
  if (!FUND_VIDEO.show) return null;
  return (
    <figure className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-xl border-2 border-gold bg-black shadow-card">
        <video
          className="block aspect-video w-full"
          controls
          playsInline
          preload="none"
          poster={FUND_VIDEO.poster}
          aria-label={`${FUND_VIDEO.title} video`}
        >
          <source src={FUND_VIDEO.src} type="video/mp4" />
          <track kind="captions" src={FUND_VIDEO.captions} srcLang="en" label="English" default />
          Your browser can't play this video. <a href={FUND_VIDEO.src}>Download it</a> instead.
        </video>
      </div>
      <figcaption className="mt-3 text-center text-sm">
        <span className="font-display text-gold-deep">{FUND_VIDEO.title}</span> · Why Baltimore youth need this
        pathway (1:31, captions available)
      </figcaption>
    </figure>
  );
}
