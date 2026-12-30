import Container from "@/components/ui/Container";
import { site } from "@/lib/site";

type Faq = { q: string; a: string };

function list(names: string[]) {
  return names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
    : names.join("");
}

function faqColumns(india: string[], abroad: string[]): Faq[][] {
  const name = site.name;
  return [
    [
      {
        q: `Who is ${name}?`,
        a: `${name} is a wedding and event planning studio founded in Delhi in 2020. We plan weddings, corporate events and celebrations in India and abroad.`,
      },
      {
        q: `When was ${name} founded?`,
        a: "We were founded in Delhi in 2020, and have since planned and executed 100+ weddings.",
      },
      {
        q: `Who is Karan Saluja, the founder of ${name}?`,
        a: `Karan Saluja is the Founder & Director of ${name}, with a degree in Hotel Management and a background at The Leela Palace, Taj Mahal New Delhi and JW Marriott.`,
      },
      {
        q: `What types of weddings does ${name} plan?`,
        a: "Everything from intimate family ceremonies to grand destination and royal Indian weddings.",
      },
      {
        q: `Where does ${name} plan destination weddings?`,
        a: `Across India, including ${list(india)}, and abroad, including ${list(abroad)}.`,
      },
      {
        q: `How does ${name} personalise each wedding?`,
        a: "We begin by getting to know you. The colours, details and flow of each function are planned around your story, so the celebration feels like yours.",
      },
      {
        q: `How many weddings does ${name} take on each year?`,
        a: "We accept only 12–15 weddings a year, so our team stays closely involved with every couple from start to finish.",
      },
    ],
    [
      {
        q: `What makes ${name} different from other wedding planners?`,
        a: "One team handles venue, design, vendors, hospitality and on-ground execution, and we limit the number of weddings we take on, so each couple gets close attention.",
      },
      {
        q: `Does ${name} offer only luxury wedding planning?`,
        a: "We plan everything from intimate family ceremonies to grand destination weddings. Share your guest count and budget, and we will put together a proposal around them.",
      },
      {
        q: "Can we plan a wedding in India while living abroad?",
        a: "Yes. Couples can plan with us from anywhere in the world, and we look after the arrangements on the ground.",
      },
      {
        q: "How involved do we need to be in the planning?",
        a: "As much or as little as you like. Choose full planning, or only the parts you want help with.",
      },
      {
        q: `In which locations does ${name} plan weddings?`,
        a: "We are based in New Delhi and plan weddings in Delhi NCR, across India and at international destinations.",
      },
      {
        q: `What can we expect when we first contact ${name}?`,
        a: "We review your dates, preferred destination, guest count, budget and vision, then set up an introductory call.",
      },
      {
        q: "What does an “Ashraya” wedding mean?",
        a: "A celebration that feels like home: personal and warm, where people don’t just attend but genuinely connect. A home for your events, where love feels safe.",
      },
    ],
  ];
}

/** About page: questions in two columns, each opening to show its answer. */
export default function AboutFaqs({ india, abroad }: { india: string[]; abroad: string[] }) {
  return (
    <section className="bg-sand py-14 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl text-ink sm:text-4xl text-balance">
          Frequently Asked Questions About {site.name}
        </h2>
        <p className="mt-2 text-center font-serif text-xl text-ink-soft">
          Learn More About Our Wedding Planning Approach
        </p>
        <div className="mt-10 grid gap-x-16 lg:grid-cols-2 lg:items-start">
          {faqColumns(india, abroad).map((column, i) => (
            <div key={i}>
              {column.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="h-3.5 w-3.5 flex-none rounded-full bg-ink" aria-hidden />
                    <span className="flex-1 font-serif text-lg text-ink">{faq.q}</span>
                    <span
                      className="flex-none text-2xl leading-none text-ink transition-transform group-open:rotate-90"
                      aria-hidden
                    >
                      ›
                    </span>
                  </summary>
                  <p className="pb-4 pl-[1.875rem] pr-8 leading-relaxed text-ink-soft">{faq.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
