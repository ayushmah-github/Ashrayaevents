import Image from "next/image";
import Link from "next/link";
import { getPortfolio } from "@/lib/cms/content";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

/** "Wedding Stories" — tall portrait cards of past celebrations. */
export default async function WeddingStories() {
  const stories = (await getPortfolio()).slice(0, 4);
  return (
    <section className="bg-cream pt-14 pb-10 sm:pt-20 sm:pb-12 lg:pt-28 lg:pb-16">
      <Container size="wide">
        <div className="text-center">
          <h2 className="text-3xl uppercase tracking-wide text-ink sm:text-4xl">
            Real Wedding Stories
          </h2>
          <p className="mt-2 text-ink-soft">Special Moments</p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stories.map((s, i) => (
            <Reveal key={s.id} delayIndex={i % 4} as="div">
              <Link href="/portfolio" className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-3 text-center font-serif text-lg text-maroon">{s.title}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
