import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import credits from "@/lib/photo-credits.json";

export const metadata: Metadata = {
  title: "Photo Credits",
  robots: { index: false },
};

/** The photo licences require naming each photographer and linking the source. */
export default function PhotoCreditsPage() {
  return (
    <Section tone="cream" containerSize="narrow" className="pt-32! sm:pt-40!">
      <h1 className="text-3xl text-ink sm:text-4xl">Photo credits</h1>
      <p className="mt-4 text-ink-soft">
        Destination and venue photos used under their licences, resized and cropped.
      </p>
      <ul className="mt-6 space-y-2 text-ink-soft">
        {Object.entries(credits).map(([key, c]) => (
          <li key={key}>
            <span className="capitalize">{key.replace(/-/g, " ")}</span>:{" "}
            <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline">
              {c.author} ({c.license})
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
