import Image from "next/image";
import { site } from "@/lib/site";
import { collageImages } from "@/lib/content";
import { getSiteSettings } from "@/lib/cms/content";
import { getPageContent } from "@/lib/cms/about";

/**
 * Instagram band: a title, one row of square photos and the handle laid over
 * the middle, all linking to the profile. Photos are uploaded in admin →
 * Home / Site Settings → Instagram photos; until then the home collage photos
 * are shown.
 */
export default async function InstagramStrip({
  title = "Follow us on Instagram",
}: {
  title?: string;
}) {
  const [section, settings] = await Promise.all([
    getPageContent("instagram_strip"),
    getSiteSettings(),
  ]);
  const uploaded = (section.galleryImages ?? []).filter(Boolean);
  const photos = (uploaded.length ? uploaded : settings.collageImages ?? collageImages).slice(0, 8);

  return (
    <div>
      <h2 className="text-center font-serif text-3xl text-ink sm:text-4xl">{title}</h2>
      <div className="relative mt-6">
        <div className="grid grid-cols-4 gap-2 md:grid-cols-8 lg:gap-3">
          {photos.map((src, i) => (
            <a
              key={i}
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram photo ${i + 1}`}
              className="group relative aspect-square overflow-hidden"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 768px) 25vw, 13vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
        <a
          href={site.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white/90 px-6 py-3 font-serif text-xl text-ink transition-colors hover:bg-white hover:text-maroon sm:px-12 sm:py-4 sm:text-3xl"
        >
          {site.social.instagramHandle}
        </a>
      </div>
    </div>
  );
}
