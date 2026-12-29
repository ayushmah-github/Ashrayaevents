import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Breadcrumb from "@/components/shared/Breadcrumb";
import ScatteredCollage from "@/components/sections/ScatteredCollage";
import InstagramStrip from "@/components/sections/InstagramStrip";
import InquiryDrawer from "@/components/shared/InquiryDrawer";
import { collageImages as fallbackGallery } from "@/lib/content";
import { getPageContent, getRecognitions, getDestinations } from "@/lib/cms/about";

const DEFAULT_DESCRIPTION =
  "Meet Ashraya Events — a wedding & event planning studio crafting warm, elegant, unforgettable celebrations.";
const DEFAULT_INTRO =
  "We like being upfront about how we work — so before anything else, you can see how we think, how we plan, and decide for yourself if we're the right fit for your celebration.";
const DEFAULT_JOURNEY_IMAGE =
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=70&auto=format&fit=crop";

const STORY = [
  "Growing up in a Punjabi family, there was never a shortage of reasons to celebrate. A cousin coming over for a sleepover, someone’s birthday, an anniversary, or simply the family getting together — every little occasion was reason enough to make a day of it.",
  "And those celebrations were never really about the occasion; they were about the people, the laughter, the warmth and the memories we made along the way.",
  "Through Ashraya, we bring people together, create reasons to celebrate and strive to recreate that feeling of happiness, warmth and belonging that has always been at the heart of our family celebrations.",
  "We always felt that corporate and social events could be so much more than just grandeur, theatrics and impressing an audience. We wanted to move away from events that were simply about putting up a show and create experiences that felt personal, meaningful and brought people closer. Celebrations where people don’t just attend, but genuinely connect, participate and take home memories.",
  "Today, a big part of what we do is understanding the psychology of spaces: how a setting, its atmosphere, its design and the smallest details can influence how people feel, interact and connect. We believe great celebrations aren’t just seen; they’re felt.",
  "And that’s what we strive to create at Ashraya. Thoughtfully imagined experiences, understated elegance and celebrations that bring people together, with a feeling that stays long after the occasion is over.",
];

const CTA_LINK_CLASS =
  "mt-5 inline-block border-b-2 border-maroon pb-1 text-xs font-semibold uppercase tracking-widest text-maroon transition-colors hover:border-gold-dark hover:text-gold-dark";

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
    recognitionsSection,
    destinationsSection,
    instagramSection,
    recognitions,
    destinations,
  ] = await Promise.all([
    getPageContent("about_hero"),
    getPageContent("about_approach"),
    getPageContent("about_personal"),
    getPageContent("about_journey"),
    getPageContent("about_recognitions"),
    getPageContent("about_destinations"),
    getPageContent("about_instagram"),
    getRecognitions(),
    getDestinations(),
  ]);

  const domestic = destinations.filter((d) => d.region === "Domestic");
  const international = destinations.filter((d) => d.region === "International");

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
        <Section tone="cream" className="pt-28 sm:pt-40 lg:pt-40 xl:pt-32">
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
                <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
                  {hero.subtitle || DEFAULT_INTRO}
                </p>
                <InquiryDrawer triggerLabel="Inquire Now" triggerClassName={CTA_LINK_CLASS} />
              </Reveal>

            </div>
          </div>
        </Section>
      )}

      {/* Our story */}
      <Section tone="cream" className="pt-0!">
        <Reveal className="mx-auto max-w-3xl space-y-5 text-center text-lg leading-relaxed text-ink-soft">
          {STORY.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pt-3 text-2xl text-maroon">Ashraya Events — Where Love Feels Safe.</p>
        </Reveal>
      </Section>

      {/* Our Approach */}
      {approach.isPublished && (
        <Section tone="sand">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-gold-dark">{approach.subtitle || "Our approach"}</p>
            <h2 className="mt-4 text-4xl text-ink sm:text-5xl text-balance">
              {approach.title || "Our Approach"}
            </h2>
            <div className="mx-auto mt-6 space-y-4 whitespace-pre-line text-left text-lg leading-relaxed text-ink-soft sm:text-center">
              {approach.bodyMarkdown ||
                "We believe planning a celebration is about more than logistics — it's about understanding people, emotions and the story behind every gathering. We take on a limited number of events at a time, so we can give each one our full creativity and attention, from the first conversation to the very last farewell."}
            </div>
          </Reveal>
        </Section>
      )}

      {/* Personal by Design */}
      {personal.isPublished && (
        <Section tone="cream">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-gold-dark">{personal.subtitle || "Our philosophy"}</p>
            <h2 className="mt-4 text-4xl text-ink sm:text-5xl text-balance">
              {personal.title || "Personal by Design"}
            </h2>
            <div className="mx-auto mt-6 space-y-4 whitespace-pre-line text-left text-lg leading-relaxed text-ink-soft sm:text-center">
              {personal.bodyMarkdown ||
                "What defines an Ashraya celebration is the personalisation behind it — the small, thoughtful details that turn an event into a memory. A colour palette that reflects you, a welcome note in your own words, a detail only your closest guests will notice. Behind every relaxed, effortless day sits a meticulously planned one."}
            </div>
          </Reveal>
        </Section>
      )}

      {/* Our Journey */}
      {journey.isPublished && (
        <Section tone="sand">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal delayIndex={1} className="order-2 lg:order-1">
              <p className="eyebrow text-gold-dark">{journey.subtitle || "Our journey"}</p>
              <h2 className="mt-4 text-4xl text-ink sm:text-5xl text-balance">
                {journey.title || "A Journey Beyond Borders"}
              </h2>
              <div className="mt-6 whitespace-pre-line text-lg leading-relaxed text-ink-soft">
                {journey.bodyMarkdown ||
                  "[PLACEHOLDER] Ashraya Events began with a simple belief — that every celebration deserves to feel personal and unforgettable. What started small has grown into a studio trusted for weddings and events across cities and destinations, each one carrying the same philosophy: thoughtful, elegant, and designed around you."}
              </div>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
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

      {/* Recognised Excellence */}
      {recognitions.length > 0 && recognitionsSection.isPublished && (
        <Section tone="cream">
          <SectionHeading
            eyebrow={recognitionsSection.subtitle || "Recognised excellence"}
            title={recognitionsSection.title || "Honoured, but not defined by it"}
          />
          <ul className="mx-auto mt-10 max-w-xl space-y-4">
            {recognitions.map((r, i) => (
              <Reveal key={r} delayIndex={i % 4}>
                <li className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-[0_10px_40px_-30px_rgba(74,16,32,0.4)]">
                  <span className="mt-0.5 text-gold-dark">✦</span>
                  <span className="text-ink">{r}</span>
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-xl whitespace-pre-line text-center text-ink-soft">
            {recognitionsSection.bodyMarkdown ||
              "While these honours mean a great deal to us, our greatest reward is still hearing a couple say their celebration felt truly like them."}
          </p>
        </Section>
      )}

      {/* Destinations */}
      {destinations.length > 0 && destinationsSection.isPublished && (
        <Section tone="sand">
          <SectionHeading
            eyebrow={destinationsSection.subtitle || "Where we celebrate"}
            title={destinationsSection.title || "Destinations"}
            intro={destinationsSection.bodyMarkdown}
          />
          <div className="mx-auto mt-12 grid max-w-2xl gap-10 sm:grid-cols-2">
            {domestic.length > 0 && (
              <Reveal>
                <h3 className="text-xl text-maroon">India</h3>
                <ul className="mt-4 space-y-2 text-ink-soft">
                  {domestic.map((d) => (
                    <li key={d.name}>{d.name}</li>
                  ))}
                </ul>
              </Reveal>
            )}
            {international.length > 0 && (
              <Reveal delayIndex={1}>
                <h3 className="text-xl text-maroon">International</h3>
                <ul className="mt-4 space-y-2 text-ink-soft">
                  {international.map((d) => (
                    <li key={d.name}>{d.name}</li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </Section>
      )}

      {/* Instagram */}
      {instagramSection.isPublished && (
        <Section tone="cream" containerSize="wide">
          <InstagramStrip title={instagramSection.title || "Moments, as they happen"} />
        </Section>
      )}
    </>
  );
}
