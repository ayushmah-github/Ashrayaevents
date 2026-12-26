import { getSiteSettings } from "@/lib/cms/content";
import { isVideoUrl } from "@/lib/utils";

const DEFAULT_POSTER =
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=2000&q=70&auto=format&fit=crop";

/**
 * Full-bleed silent looping video (or photo). Editable
 * in admin (Site Settings → Film band photo or video).
 */
export default async function VideoShowcase() {
  const settings = await getSiteSettings();
  const media = settings.videoPoster || DEFAULT_POSTER;
  // An uploaded video plays on its own; a photo stays as the poster.
  const isVideo = isVideoUrl(media);
  const poster = isVideo ? undefined : media;
  const videoSrc = isVideo ? media : settings.heroVideo || "/video/showreel.mp4";
  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <video
        key={videoSrc}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={poster}
      >
        <source src={videoSrc} type={videoSrc.includes(".webm") ? "video/webm" : "video/mp4"} />
      </video>
    </section>
  );
}
