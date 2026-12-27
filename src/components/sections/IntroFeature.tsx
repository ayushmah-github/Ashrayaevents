import Image from "next/image";
import ReactMarkdown from "react-markdown";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { getSiteSettings } from "@/lib/cms/content";

const DEFAULT_TITLE =
  "Best Wedding Planner in Delhi NCR, India for Luxury, Destination & Royal Indian Weddings";
// The previous default. If it was saved in the admin as-is, use the new one.
const OLD_TITLE =
  "Experience royal elegance with a wedding planner devoted to timeless Indian celebrations.";
// Markdown: **bold**, *italic* and [links](/path) work here and in the admin.
const DEFAULT_BODY = `We at **Ashraya Events** pride ourselves on *creating wedding experiences that will forever be etched in everyone\u2019s memory* through our portrayal of the true character of each couple. By incorporating your distinct style, personality, and vision into the event, we make sure your memorable experience matches who you are. We pride ourselves on being one of the [top 10 wedding planners in India](/contact), providing a range of services from **luxurious weddings** to **destination weddings** and majestic Indian weddings all around the world. Whatever you have in mind for your special day, be it a cozy and intimate wedding ceremony among family and close friends, a luxurious and extravagant wedding ceremony, or a **majestic royal Indian wedding ceremony**, our expert team will make your dreams come true. Our wedding planners will handle everything for you in detail to **create your dream wedding** without you having to worry about anything. From choosing the right venue to planning the decor, entertainment, catering, and logistics, everything is planned by us.`;
// The previous default opened like this. If it was saved in the admin as-is,
// use the new text.
const OLD_BODY_START = "Ashraya Events delivers exceptional wedding experiences";
const DEFAULT_IMG1 =
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=75&auto=format&fit=crop";
const DEFAULT_IMG2 =
  "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=900&q=75&auto=format&fit=crop";

/**
 * Home intro. On desktop: a tall photo on the left, the heading across the top
 * of the other two columns, then a second, lower photo with the copy beside it.
 * All fields are editable in the admin (Site Settings).
 */
export default async function IntroFeature() {
  const s = await getSiteSettings();
  const saved = s.introTitle?.trim();
  const title = saved && saved !== OLD_TITLE ? saved : DEFAULT_TITLE;
  const savedBody = s.introBody?.trim();
  const body = savedBody && !savedBody.startsWith(OLD_BODY_START) ? savedBody : DEFAULT_BODY;
  const img1 = s.introImage1 || DEFAULT_IMG1;
  const img2 = s.introImage2 || DEFAULT_IMG2;

  const frame = "relative aspect-[3/4] overflow-hidden rounded-md";

  return (
    <section className="bg-cream py-12 sm:py-16 lg:py-20">
      <Container size="wide">
        <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:grid-cols-[1fr_1fr_1.28fr] lg:gap-x-12 lg:gap-y-16 xl:gap-x-[4.5rem] xl:gap-y-20">
          <Reveal className="col-span-2 lg:col-start-2 lg:row-start-1">
            <h1 className="mb-5 font-serif text-[2rem] leading-[1.2] text-[#262626] text-balance lg:mb-0 xl:text-[2.5rem]">
              {title}
            </h1>
          </Reveal>

          <Reveal className={`${frame} lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-4`}>
            <Image
              src={img1}
              alt="An elegant Indian wedding by Ashraya Events"
              fill
              sizes="(max-width: 1024px) 50vw, 30vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delayIndex={1} className={`${frame} lg:col-start-2 lg:row-start-2`}>
            <Image
              src={img2}
              alt="A destination wedding setup by Ashraya Events"
              fill
              sizes="(max-width: 1024px) 50vw, 30vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delayIndex={1} className="col-span-2 mt-4 lg:col-span-1 lg:col-start-3 lg:row-start-2 lg:mt-0">
            <div className="space-y-5 font-serif text-lg leading-[1.75] text-[#3a3a3a] xl:text-[1.2rem] [&_a]:font-semibold [&_a]:text-[#1f2a5c] [&_a]:underline [&_strong]:font-bold">
              <ReactMarkdown>{body}</ReactMarkdown>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
