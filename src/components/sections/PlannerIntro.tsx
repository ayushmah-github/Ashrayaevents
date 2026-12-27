import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site";

/** Two-column statement below the film band: headline, divider, team note. */
export default function PlannerIntro() {
  return (
    <section className="bg-sand py-14 sm:py-20 lg:py-28">
      <Container size="wide">
        <Reveal className="grid md:grid-cols-2">
          <h2 className="border-b border-ink/60 pb-8 text-center text-3xl leading-snug text-ink md:border-b-0 md:border-r md:pb-0 md:pr-10 md:text-right lg:pr-16 lg:text-4xl lg:leading-snug">
            Unforgettable Moments by {site.name}: Best Wedding Planner in India for
            Luxury &amp; Destination Weddings
          </h2>
          <div className="pt-8 text-center md:pl-10 md:pt-0 md:text-left lg:pl-16">
            {/* Always two lines: each half is its own unwrappable row. */}
            <p className="whitespace-nowrap font-serif text-base italic min-[360px]:text-lg min-[390px]:text-xl leading-snug text-ink md:text-lg lg:text-2xl xl:text-3xl xl:leading-snug">
              <span className="block">Our Team of Professional Wedding</span>
              <span className="block">Planners Will Come to Your Help</span>
            </p>
            <Link
              href="/how-it-works"
              className="mt-5 inline-block font-serif text-3xl italic text-ink underline underline-offset-8 transition-colors hover:text-maroon"
            >
              Our Approach
            </Link>
          </div>
        </Reveal>

        <Reveal>
          <p className="mx-auto mt-10 max-w-5xl text-center font-serif text-base leading-relaxed text-ink-soft">
            From the very first conversation, our focus is on understanding your
            vision, style, traditions, and the story behind your celebration. As the{" "}
            <Link href="/contact" className="font-semibold text-maroon underline">
              best wedding planner in India
            </Link>
            , {site.name}{" "}transforms your ideas into thoughtfully curated experiences
            where every detail is planned with creativity, precision, and care.
            Founded in Delhi in 2020, we have planned and executed 100+ weddings
            across India and international destinations. From intimate celebrations
            and elegant mountain weddings to luxurious destination and royal Indian
            weddings, our team creates experiences that reflect each couple&rsquo;s
            personality and vision. We intentionally accept only 12-15 weddings each
            year, allowing our team to remain closely involved with every couple
            throughout the planning journey. From destination and venue selection to
            wedding design and décor, vendor management, hospitality, logistics, and
            on-ground execution, we bring every element together through one seamless
            planning process. With over 6 years of experience and a personalised
            approach to every celebration, {site.name} is a trusted choice for couples
            looking for a luxury wedding planner in India, an experienced destination
            wedding planner, or a dedicated team to plan their wedding in India from
            anywhere in the world.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
