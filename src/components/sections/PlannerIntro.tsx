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
            <p className="font-serif text-3xl italic leading-snug text-ink lg:text-4xl lg:leading-snug">
              Our Team of Professional Wedding Planners Will Come to Your Help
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
          <p className="mt-12 text-center font-serif text-xl leading-relaxed text-ink-soft">
            From the very first conversation, we focus on understanding your vision,
            your style, your traditions and the story behind your celebration. As your{" "}
            <Link href="/contact" className="font-semibold text-maroon underline">
              wedding planner in India
            </Link>
            , {site.name} turns that into a celebration that feels entirely your own,
            from the first idea to the final farewell.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
