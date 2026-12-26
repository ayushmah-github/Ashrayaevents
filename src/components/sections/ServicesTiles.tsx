import Image from "next/image";
import { getServiceTiles } from "@/lib/cms/home";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

/** "Wedding Planning Services" — image tiles (editable in admin → Home · Service Tiles). */
export default async function ServicesTiles() {
  const capabilities = await getServiceTiles();
  return (
    <section className="bg-cream pb-14 sm:pb-20 lg:pb-28">
      <Container size="wide">
        <SectionHeading title="Wedding Planning Services" />
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delayIndex={i % 4} as="div">
              <div className="group relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center p-4 lg:p-3">
                  <h3 className="text-center font-serif text-xl leading-tight text-cream sm:text-2xl lg:text-base xl:text-lg">
                    {c.title}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
