import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";
import credits from "@/lib/photo-credits.json";
import { getPageContent } from "@/lib/cms/about";
import { uploadableVenues, venuePhotoKey } from "@/lib/venue-photos";

const link = "font-semibold text-maroon underline underline-offset-2 hover:text-maroon-dark";
const heading = "text-center text-3xl text-[#262626] sm:text-4xl";
const copy = "mt-6 space-y-4 text-center font-serif text-base leading-relaxed text-[#3a3a3a]";

type Card = { label: string; photo?: keyof typeof credits; upload?: string; href?: string };

const destinations: Card[] = [
  { label: "Jaipur", photo: "jaipur" },
  { label: "Udaipur", photo: "udaipur" },
  { label: "Chandigarh", photo: "chandigarh" },
  { label: "Jodhpur", photo: "jodhpur" },
  { label: "Mussoorie", photo: "mussoorie" },
  { label: "Jaisalmer", photo: "jaisalmer" },
].map((c) => ({ ...c, label: `Wedding Planner in ${c.label}`, photo: c.photo as Card["photo"], href: "/contact" }));

/** A venue without a photo gets a plain card: better than showing another building. */
const venues: Card[] = [
  { label: "Rambagh Palace, Jaipur", photo: "rambagh" },
  { label: "The Oberoi Udaivilas, Udaipur", photo: "udaivilas" },
  { label: "Taj Lake Palace, Udaipur", photo: "lake-palace" },
  { label: "Umaid Bhawan Palace, Jodhpur", photo: "umaid" },
  { label: "The Taj Mahal Palace, Mumbai", photo: "taj-mumbai" },
  { label: "Samode Palace, Jaipur", photo: "samode" },
  { label: "Kumarakom Lake Resort, Kerala", photo: "kumarakom" },
  { label: "Fairmont, Jaipur", photo: "fairmont" },
  { label: "Amanbagh, Alwar (Near Jaipur)" },
  { label: "The Leela Palace, Udaipur", photo: "leela-udaipur" },
  { label: "The Leela Palace, Jaipur" },
  { label: "Raffles, Udaipur" },
  { label: "The Savoy, Mussoorie", photo: "savoy" },
  { label: "Grand Hyatt, Goa", photo: "hyatt-goa" },
  { label: "Suryagarh, Jaisalmer" },
  { label: "Taj Chandigarh, Chandigarh" },
];

const faqs: { q: string; a: string }[] = [
  {
    q: `What does the ${site.name} team take care of?`,
    a: "Destination and venue selection, wedding design and décor, vendor management, hospitality, logistics and on-ground execution, all through one planning process.",
  },
  {
    q: "How many weddings have you planned?",
    a: "Since we were founded in Delhi in 2020, we have planned and executed 100+ weddings across India and international destinations.",
  },
  {
    q: "How many weddings do you take on each year?",
    a: "We accept only 12–15 weddings a year, so our team stays closely involved with every couple from start to finish.",
  },
  {
    q: "Can you plan a wedding outside my city?",
    a: "Yes. We plan destination weddings across India and abroad, and couples can plan their wedding with us from anywhere in the world.",
  },
  {
    q: "Which destinations do you plan weddings in?",
    a: "Popular choices include Jaipur, Udaipur, Goa, Shimla, Chandigarh and Delhi NCR in India, as well as Dubai, Bali, the Maldives and Thailand.",
  },
  {
    q: "Do you plan small weddings too?",
    a: "Yes. We plan everything from intimate family ceremonies to grand destination and royal Indian weddings.",
  },
  {
    q: "How much does a destination wedding in India cost?",
    a: "It depends on the destination, venue, dates, guest count and the style you want. Share these with us and we will put together a proposal around your budget.",
  },
  {
    q: "Do you handle wedding décor and design?",
    a: "Yes. Design and décor are planned around your story and coordinated with the rest of the celebration.",
  },
  {
    q: "When should we contact a wedding planner?",
    a: "As early as you can. Popular venues and auspicious dates fill up quickly, especially for destination weddings.",
  },
  {
    q: `How do we get in touch with ${site.name}?`,
    a: "Send us your details through the Contact page or message us on WhatsApp, and we will set up a first conversation.",
  },
  {
    q: `Why should we choose ${site.name} for a destination wedding?`,
    a: "One team handles venue, design, vendors, hospitality and on-ground execution, and we limit ourselves to 12–15 weddings a year so each couple gets close attention.",
  },
  {
    q: "Do you plan weddings for NRI and international couples?",
    a: "Yes. Couples can plan with us from anywhere in the world, and we look after the arrangements on the ground.",
  },
  {
    q: "Do you offer wedding planning packages?",
    a: "Tell us which parts of the wedding you want help with and we will put together a proposal for them.",
  },
  {
    q: "What is included in full-service wedding planning?",
    a: "Destination and venue selection, design and décor, vendor management, hospitality, logistics and execution on the wedding days.",
  },
  {
    q: "How do we choose a wedding planner?",
    a: "Look at their past work, ask how many weddings they take on at a time, and check that you are comfortable talking to the people who will actually run your days.",
  },
  {
    q: "What makes a good wedding planner?",
    a: "Listening carefully, being clear about budget and timelines, and staying calm when plans change.",
  },
  {
    q: "What should we have ready for the first conversation?",
    a: "A rough date, guest count, preferred destinations, budget range and any ideas or photos you like. It is fine if some of these are still undecided.",
  },
  {
    q: "Can you help us shortlist venues?",
    a: "Yes. We compare venues against your dates, guest list, budget and style, and help you decide.",
  },
  {
    q: "Do you manage guest stay and travel?",
    a: "Hospitality and logistics are part of our planning, including guest arrangements around the venue.",
  },
  {
    q: "Can you arrange different themes for each function?",
    a: "Yes. Each ceremony can have its own look while the whole celebration still feels connected.",
  },
];

function Cards({ cards }: { cards: Card[] }) {
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {cards.map((c) => {
        const src = c.upload || (c.photo && `/venues/${c.photo}.jpg`);
        const inner = (
          <>
            {src && (
              <Image
                src={src}
                alt={c.label}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <span className="absolute left-0 top-[9%] max-w-[92%] rounded-r-full bg-[#65303d] py-2.5 pl-6 pr-8 font-serif text-lg leading-tight text-white shadow-md xl:text-xl">
              {c.label}
            </span>
          </>
        );
        const box =
          "group relative block aspect-[3/2] overflow-hidden rounded-2xl bg-gradient-to-br from-[#d9c3ad] to-[#a98b78] shadow-[var(--shadow-soft)]";
        return (
          <li key={c.label}>
            {c.href ? (
              <Link href={c.href} className={box}>
                {inner}
              </Link>
            ) : (
              <div className={box}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The photo licences require naming each photographer and linking the source. */
function PhotoCredits() {
  return (
    <details className="mt-10 text-center text-xs text-ink-soft">
      <summary className="cursor-pointer">Photo credits</summary>
      <p className="mt-2">
        Photos from Wikimedia Commons, resized and cropped:{" "}
        {Object.entries(credits).map(([key, c], i) => (
          <span key={key}>
            {i > 0 && "; "}
            <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline">
              {c.author} ({c.license})
            </a>
          </span>
        ))}
      </p>
    </details>
  );
}

/** Home: destinations and venues copy, followed by two columns of FAQs. */
export default async function DestinationGuide() {
  // A photo uploaded in the admin panel takes the place of the bundled one.
  const uploads = new Map(
    await Promise.all(
      uploadableVenues.map(
        async (v) => [v.label, (await getPageContent(venuePhotoKey(v.key))).mediaUrl] as const,
      ),
    ),
  );
  const venueCards = venues.map((v) => ({ ...v, upload: uploads.get(v.label) }));
  const half = Math.ceil(faqs.length / 2);
  return (
    <section className="bg-sand py-14 sm:py-20 lg:py-28">
      <Container size="wide">
        <h2 className={heading}>Best Wedding Destinations in India</h2>
        <div className={copy}>
          <p>
            Planning to <Link href="/contact" className={link}>get married in India</Link>?
            From palace cities and hill stations to the coast, every destination has its
            own architecture, landscape, culture and hospitality. As a{" "}
            <Link href="/how-it-works" className={link}>luxury wedding planner in India</Link>,{" "}
            {site.name} plans weddings in Jaipur, Udaipur, Jodhpur, Jaisalmer, Mussoorie, Chandigarh, Goa,
            Shimla and{" "}
            <Link href="/wedding-planner-in-delhi-ncr" className={link}>Delhi NCR</Link>,
            along with other destinations you have in mind.
          </p>
        </div>
        <Cards cards={destinations} />

        <h2 className={`${heading} mt-14 lg:mt-20`}>Best Wedding Venues in India</h2>
        <div className={copy}>
          <p>
            The venue sets the tone for everything that follows. Rajasthan&rsquo;s palace
            hotels suit a royal celebration, Goa&rsquo;s beach resorts make for relaxed
            seaside vows, and hill retreats offer a quiet, intimate setting.
          </p>
          <p>
            We help you compare venues against your vision, guest list and budget, then
            handle the décor, hospitality, logistics and on-ground coordination, so your
            family can simply enjoy the days together.
          </p>
          <p>
            Whether you picture a palace wedding, a beach ceremony, a grand resort
            celebration or a small gathering in the mountains, we plan it around you,
            including for couples living abroad who are celebrating in India.
          </p>
        </div>
        <Cards cards={venueCards} />
        <PhotoCredits />

        <h2 className={`${heading} mt-14 uppercase lg:mt-20`}>Wedding FAQs</h2>
        <p className="mt-2 text-center font-serif text-lg text-[#3a3a3a]">
          Common destination wedding questions
        </p>
        <div className="mt-10 grid items-start gap-x-16 md:grid-cols-2">
          {[faqs.slice(0, half), faqs.slice(half)].map((column, i) => (
            <div key={i}>
              {column.map((f) => (
                <details key={f.q} className="group border-b border-ink/10">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="h-3 w-3 flex-none rounded-full bg-[#262626]" aria-hidden />
                    <span className="flex-1 font-serif text-xl text-[#262626]">{f.q}</span>
                    <span className="text-2xl transition-transform group-open:rotate-90" aria-hidden>
                      ›
                    </span>
                  </summary>
                  <p className="pb-5 pl-7 text-base leading-relaxed text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
