import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ScatteredCollage from "@/components/sections/ScatteredCollage";
import AboutFaqs from "@/components/sections/AboutFaqs";
import InstagramStrip from "@/components/sections/InstagramStrip";
import InquiryDrawer from "@/components/shared/InquiryDrawer";
import { collageImages as fallbackGallery } from "@/lib/content";
import { getPageContent, getDestinations, getFounders } from "@/lib/cms/about";

const DEFAULT_DESCRIPTION =
  "Meet Ashraya Events — a wedding & event planning studio crafting warm, elegant, unforgettable celebrations.";
const DEFAULT_FOUNDER_IMAGE =
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=70&auto=format&fit=crop";
const DEFAULT_DESTINATIONS_IMAGE = "/how-it-works/wedding-day.jpg";
const DEFAULT_JOURNEY_IMAGE =
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=70&auto=format&fit=crop";

// The team's story, condensed to sit beside the photo collage.
const DEFAULT_INTRO = `Growing up in a Punjabi family, there was never a shortage of reasons to celebrate — a cousin’s sleepover, a birthday, an anniversary, or simply the family getting together. Those celebrations were never really about the occasion; they were about the people, the laughter and the memories.

Through Ashraya, we recreate that warmth and belonging. We wanted corporate and social events to be more than grandeur and putting up a show — experiences that feel personal, where people don’t just attend, but genuinely connect.

We study the psychology of spaces — how setting, design and the smallest details shape the way people feel — because great celebrations aren’t just seen; they’re felt.`;

const CTA_LINK_CLASS =
  "mt-5 inline-block border-b-2 border-maroon pb-1 text-xs font-semibold uppercase tracking-widest text-maroon transition-colors hover:border-gold-dark hover:text-gold-dark";

/** Founder bios are typed in the admin with *stars* around phrases to stress. */
function boldStars(text: string) {
  return text
    .split(/(\*{1,2}[^*\n]+\*{1,2})/)
    .map((part, i) =>
      i % 2 ? (
        <strong key={i} className="font-bold text-ink">
          {part.replace(/^\*+|\*+$/g, "")}
        </strong>
      ) : (
        part
      ),
    );
}

/** A heading and text, centred on its own or beside a photo added in the admin. */
function TextSection({
  tone,
  title,
  body,
  image,
  imageRight,
}: {
  tone: "sand" | "cream";
  title: string;
  body: string;
  image?: string;
  imageRight?: boolean;
}) {
  const text = (
    <Reveal className={image ? "" : "mx-auto max-w-3xl text-center"}>
      <h2 className="text-4xl text-ink sm:text-5xl text-balance">{title}</h2>
      <div
        className={`mt-6 whitespace-pre-line text-lg leading-relaxed text-ink-soft ${
          image ? "" : "text-left sm:text-center"
        }`}
      >
        {body}
      </div>
    </Reveal>
  );

  if (!image) return <Section tone={tone}>{text}</Section>;

  return (
    <Section tone={tone}>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className={imageRight ? "lg:order-2" : ""}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl2)] shadow-[var(--shadow-soft)]">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        {text}
      </div>
    </Section>
  );
}

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getPageContent("about_hero");
  return {
    title: hero.seoTitle || "About Us",
    description: hero.seoDescription || DEFAULT_DESCRIPTION,
  };
}

export default async function AboutPage() {
  const [
    hero,
    approach,
    personal,
    journey,
    foundersSection,
    destinationsSection,
    bannerSection,
    instagramSection,
    destinations,
    founders,
  ] = await Promise.all([
    getPageContent("about_hero"),
    getPageContent("about_approach"),
    getPageContent("about_personal"),
    getPageContent("about_journey"),
    getPageContent("about_founders"),
    getPageContent("about_destinations"),
    getPageContent("about_banner"),
    getPageContent("about_instagram"),
    getDestinations(),
    getFounders(),
  ]);

  const domestic = destinations.filter((d) => d.region === "Domestic");
  const international = destinations.filter((d) => d.region === "International");

  // An intro saved in the admin wins, unless it is still the old stock line.
  const intro =
    hero.subtitle && !hero.subtitle.startsWith("We like being upfront")
      ? hero.subtitle
      : DEFAULT_INTRO;

  const galleryImages = hero.galleryImages?.length
    ? hero.galleryImages
    : hero.mediaUrl
      ? [hero.mediaUrl]
      : fallbackGallery.slice(0, 6);

  return (
    <>
      {/* Hero: a scattered photo collage on the left, breadcrumb + a stacked
          "About Us" / "Meet [Founder]" text column on the right, each ending
          in an underlined text-link CTA — matches the reference site's
          layout exactly, instead of a full-width banner + separate sections. */}
      {hero.isPublished && (
        <Section tone="cream" className="pt-28 pb-0! sm:pt-40 lg:pt-40 xl:pt-32">
          <Breadcrumb flush items={[{ label: "Home", href: "/" }, { label: "About" }]} />

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <ScatteredCollage images={galleryImages} />
            </Reveal>

            <div className="space-y-10 border-l-2 border-maroon/15 pl-6 sm:pl-8 lg:pt-6">
              <Reveal delayIndex={1}>
                <h1 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">
                  {hero.title || "About Us"}
                </h1>
                <p className="mt-4 whitespace-pre-line leading-relaxed text-ink-soft">
                  {intro}
                </p>
                <p className="mt-4 text-xl text-maroon">Ashraya Events — Where Love Feels Safe.</p>
                <InquiryDrawer triggerLabel="Inquire Now" triggerClassName={CTA_LINK_CLASS} />
              </Reveal>

            </div>
          </div>
        </Section>
      )}

      {/* Founder Spotlight — full bio for each founder (Ashraya has two). Alternates the photo
          side per founder, same pattern as Our Journey below. */}
      {founders.length > 0 && (
        <Section id="founder-story" tone="cream" className="scroll-mt-28 pt-12! lg:pt-16!">
          {/* One heading only; a saved "Founder" title gives way to it. */}
          <SectionHeading
            title={
              foundersSection.title && foundersSection.title.trim() !== "Founder"
                ? foundersSection.title
                : "Meet the team"
            }
            intro={foundersSection.bodyMarkdown}
          />

          <div className="mt-16 space-y-20">
            {founders.map((f, i) => (
              <div key={`${f.name}-${i}`} className="grid items-center gap-12 lg:grid-cols-2">
                <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl2)] shadow-[var(--shadow-soft)]">
                    <Image
                      src={f.image || DEFAULT_FOUNDER_IMAGE}
                      alt={f.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal delayIndex={1} className={i % 2 === 1 ? "lg:order-1" : ""}>
                  {founders.length > 1 && (
                    <h3 className="text-3xl text-maroon sm:text-4xl text-balance">{f.name}</h3>
                  )}
                  {f.role && (
                    <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-gold-dark">
                      {f.role}
                    </p>
                  )}
                  <div className="mt-6 whitespace-pre-line text-lg leading-relaxed text-ink-soft">
                    {boldStars(
                      f.bio ||
                        "[PLACEHOLDER] The founder's story — what led them to start Ashraya Events, their planning philosophy, and what they bring to every celebration.",
                    )}
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Our Approach */}
      {approach.isPublished && (
        <TextSection
          tone="sand"
          title={approach.title || "Our Approach"}
          body={
            approach.bodyMarkdown ||
            "We believe planning a celebration is about more than logistics — it's about understanding people, emotions and the story behind every gathering. We take on a limited number of events at a time, so we can give each one our full creativity and attention, from the first conversation to the very last farewell."
          }
          image={approach.mediaUrl}
        />
      )}

      {/* Personal by Design */}
      {personal.isPublished && (
        <TextSection
          tone="cream"
          title={personal.title || "Personal by Design"}
          body={
            personal.bodyMarkdown ||
            "What defines an Ashraya celebration is the personalisation behind it — the small, thoughtful details that turn an event into a memory. A colour palette that reflects you, a welcome note in your own words, a detail only your closest guests will notice. Behind every relaxed, effortless day sits a meticulously planned one."
          }
          image={personal.mediaUrl}
          imageRight
        />
      )}

      {/* Our Journey */}
      {journey.isPublished && (
        <Section tone="sand">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal delayIndex={1} className="order-2">
              <p className="eyebrow text-gold-dark">{journey.subtitle || "Our journey"}</p>
              <h2 className="mt-4 text-4xl text-ink sm:text-5xl text-balance">
                {journey.title || "A Journey Beyond Borders"}
              </h2>
              <div className="mt-6 whitespace-pre-line text-lg leading-relaxed text-ink-soft">
                {journey.bodyMarkdown ||
                  "[PLACEHOLDER] Ashraya Events began with a simple belief — that every celebration deserves to feel personal and unforgettable. What started small has grown into a studio trusted for weddings and events across cities and destinations, each one carrying the same philosophy: thoughtful, elegant, and designed around you."}
              </div>
            </Reveal>
            <Reveal className="order-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl2)] shadow-[var(--shadow-soft)]">
                <Image
                  src={journey.mediaUrl || DEFAULT_JOURNEY_IMAGE}
                  alt="Ashraya Events celebration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Section>
      )}

      {/* Destinations: names on the left, a full-height photo on the right */}
      {destinations.length > 0 && destinationsSection.isPublished && (
        <section
          // A strip of space keeps the list and photo clear of the banner below.
          className={
            bannerSection.isPublished && bannerSection.mediaUrl ? "bg-cream pb-10 lg:pb-16" : "bg-cream"
          }
        >
          <Container className="grid lg:grid-cols-[1.7fr_1fr] lg:gap-16">
            <Reveal className="py-14 sm:py-20">
              <h2 className="text-[clamp(1.75rem,9vw,3.75rem)] uppercase tracking-[0.08em] text-ink">
                {destinationsSection.title || "Destinations"}
              </h2>
              {destinationsSection.bodyMarkdown && (
                <p className="mt-5 text-lg text-ink-soft">{destinationsSection.bodyMarkdown}</p>
              )}
              {[
                { label: "India", places: domestic },
                { label: "International", places: international },
              ]
                .filter((group) => group.places.length > 0)
                .map((group) => (
                  <div key={group.label} className="mt-8">
                    <h3 className="text-2xl font-bold text-ink">{group.label}</h3>
                    <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-xl text-ink">
                      {group.places.map((d) => (
                        <li key={d.name} className="whitespace-nowrap">
                          • {d.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </Reveal>
            <div className="relative -mx-5 min-h-[420px] sm:-mx-8 lg:mx-0 lg:min-h-[640px]">
              <Image
                src={destinationsSection.mediaUrl || DEFAULT_DESTINATIONS_IMAGE}
                alt="Wedding destinations"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Container>
        </section>
      )}

      {/* Full-width banner, shown once a photo is added in the admin */}
      {bannerSection.isPublished && bannerSection.mediaUrl && (
        <div className="relative h-[55vh] min-h-72 w-full lg:h-[80vh]">
          <Image
            src={bannerSection.mediaUrl}
            alt="Ashraya Events celebration"
            fill
            sizes="100vw"
            className="object-cover"
          />
          {/* Small spaced capitals, low and right of centre, as on the reference */}
          <div className="absolute inset-0 bg-black/25">
            <p className="font-nav absolute inset-x-5 bottom-8 text-xs uppercase leading-loose tracking-[0.22em] text-white sm:left-[45%] sm:right-8 sm:bottom-[22%] sm:max-w-[40rem] sm:text-base">
              {bannerSection.title ||
                "Memories preserved in images that are elegant and timeless with an editorial flair."}
            </p>
          </div>
        </div>
      )}

      <AboutFaqs india={domestic.map((d) => d.name)} abroad={international.map((d) => d.name)} />

      {/* Instagram */}
      {instagramSection.isPublished && (
        <Section tone="cream" containerSize="wide">
          {/* The old stock heading, if saved in the admin, gives way to the new one. */}
          <InstagramStrip
            title={
              instagramSection.title?.startsWith("Moments, as they happen")
                ? undefined
                : instagramSection.title
            }
          />
        </Section>
      )}
    </>
  );
}
