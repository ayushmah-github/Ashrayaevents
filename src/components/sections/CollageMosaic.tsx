import { Fragment } from "react";
import Image from "next/image";
import { collageImages as fallback } from "@/lib/content";
import { getSiteSettings } from "@/lib/cms/content";
import { cn } from "@/lib/utils";

/**
 * Full-width photo mosaic with a "Celebrating Love, the Ashraya Way" tile
 * fixed in place among the photos. Upload any number of photos in the admin
 * (Site Settings → Home collage photos) — the grid grows to fit them, in the
 * order you add them, just like Shaandaar's collage.
 */
export default async function CollageMosaic() {
  const settings = await getSiteSettings();
  const uploaded = settings.collageImages ?? [];

  // Grid mode as soon as you've uploaded ANY photo — no fixed photo count.
  if (uploaded.length > 0) {
    return <Grid images={uploaded} />;
  }

  // Single ready-made collage banner (only used if no grid photos are set).
  if (settings.collageImage) {
    return (
      <section className="bg-cream">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={settings.collageImage}
            alt="Celebrating love, the Ashraya way"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
      </section>
    );
  }

  return <Grid images={fallback} />;
}

// Mosaic on a 5-column grid (from `sm` up). Photos fill it in upload order:
//   row 1:  square · wide · square · tall
//   row 2:  square · tall · text   · square
//   row 3:  square · (tall) · square · wide, or two squares when there are 11
const WIDE = "sm:col-span-2";
const TALL = "sm:row-span-2";
const SPANS: Record<number, string> = { 1: WIDE, 3: TALL, 5: TALL, 9: WIDE };
const TEXT_AFTER = 6; // the text tile follows the 6th photo (row 2, centre)

function Grid({ images }: { images: string[] }) {
  // The mosaic needs exactly 10 or 11 photos to close without holes; any more
  // (or fewer than 10) go into full-width rows of up to five.
  const inMosaic = images.length < 10 ? 0 : images.length === 11 ? 11 : 10;
  const mosaic = images.slice(0, inMosaic);
  const rest = images.slice(inMosaic);
  const rowCount = Math.ceil(rest.length / 5);
  const rows = Array.from({ length: rowCount }, (_, r) =>
    rest.slice(
      Math.round((r * rest.length) / rowCount),
      Math.round(((r + 1) * rest.length) / rowCount),
    ),
  );

  return (
    <section className="flex flex-col gap-1 bg-cream">
      {mosaic.length > 0 && (
        <div className="grid grid-cols-2 gap-1 sm:auto-rows-[19vw] sm:grid-cols-5">
          {mosaic.map((src, i) => {
            // 11 photos: split the last wide slot into two squares.
            const span = mosaic.length === 11 && i === 9 ? "" : SPANS[i];
            // Phones use two columns, so an odd last photo takes the full row.
            const lastOdd = i === mosaic.length - 1 && mosaic.length % 2 === 1;
            return (
              <Fragment key={i}>
                {i === TEXT_AFTER && <TextTile />}
                <Tile
                  src={src}
                  wide={span === WIDE}
                  className={cn(
                    "aspect-square sm:aspect-auto",
                    lastOdd && "col-span-2 sm:col-span-1",
                    span,
                  )}
                />
              </Fragment>
            );
          })}
        </div>
      )}

      {mosaic.length === 0 && <TextTile />}
      {rows.map((row, r) => (
        <div key={r} className="flex h-[50vw] gap-1 sm:h-[19vw]">
          {row.map((src, i) => (
            <Tile key={i} src={src} className="flex-1" />
          ))}
        </div>
      ))}
    </section>
  );
}

function TextTile() {
  return (
    <div className="col-span-2 flex min-h-48 items-center justify-center bg-sand p-4 text-center sm:col-span-1 sm:min-h-0">
      <p className="font-serif text-2xl leading-snug text-maroon sm:text-[1.8vw] sm:leading-[1.5]">
        Celebrating Love,
        <br />
        <span className="italic">The</span>
        <br />
        <span className="text-[1.4em] font-semibold">&ldquo;Ashraya&rdquo;</span>
        <br />
        <span className="italic">Way</span>
      </p>
    </div>
  );
}

function Tile({ src, className, wide }: { src: string; className: string; wide?: boolean }) {
  return (
    <div className={cn("group relative overflow-hidden", className)}>
      <Image
        src={src}
        alt="Ashraya Events celebration"
        fill
        sizes={wide ? "(max-width: 640px) 50vw, 40vw" : "(max-width: 640px) 50vw, 25vw"}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
  );
}
