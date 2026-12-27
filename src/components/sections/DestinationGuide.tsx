import Link from "next/link";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";

const link = "font-semibold text-maroon underline underline-offset-2 hover:text-maroon-dark";
const heading = "text-center text-3xl text-[#262626] sm:text-4xl";
const copy = "mt-6 space-y-4 text-center font-serif text-base leading-relaxed text-[#3a3a3a]";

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
];

/** Home: destinations and venues copy, followed by two columns of FAQs. */
export default function DestinationGuide() {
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
            {site.name} plans weddings in Jaipur, Udaipur, Goa, Shimla, Chandigarh and{" "}
            <Link href="/wedding-planner-in-delhi-ncr" className={link}>Delhi NCR</Link>,
            along with other destinations you have in mind.
          </p>
        </div>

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
