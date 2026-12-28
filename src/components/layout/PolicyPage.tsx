import Link from "next/link";
import Section from "@/components/ui/Section";
import { site } from "@/lib/site";

export type PolicySection = { heading: string; body: string[] };

/** Shared layout for the legal and pricing pages linked from the footer. */
export default function PolicyPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: PolicySection[];
}) {
  return (
    <Section tone="cream" containerSize="narrow" className="pt-32! sm:pt-40!">
      <h1 className="text-3xl text-ink sm:text-4xl">{title}</h1>
      <p className="mt-4 leading-relaxed text-ink-soft">{intro}</p>

      {sections.map((s) => (
        <div key={s.heading} className="mt-8">
          <h2 className="text-2xl text-ink">{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p} className="mt-3 leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>
      ))}

      <div className="mt-8 border-t border-maroon/10 pt-6 leading-relaxed text-ink-soft">
        <p>
          Questions? Email{" "}
          <a href={`mailto:${site.contact.emails[0]}`} className="break-all underline">
            {site.contact.emails[0]}
          </a>
          , call {site.contact.phones.map((p) => p.display).join(", ")}, or use our{" "}
          <Link href="/contact" className="underline">
            Contact page
          </Link>
          .
        </p>
        <p className="mt-2">
          {site.name}, {site.contact.address}
        </p>
      </div>
    </Section>
  );
}
