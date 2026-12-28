import { Fragment } from "react";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/utils";
import Button from "@/components/ui/Button";

/**
 * Company details block — address, contact, hours + map. Sits near the foot of
 * the home page. All values come from src/lib/site.ts.
 */
export default function CompanyDetails() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <Reveal>
        <p className="eyebrow text-gold-dark">Ashraya Events</p>
        <h2 className="mt-2 text-2xl text-[#262626] sm:text-3xl text-balance">
          A home for your events.
        </h2>
        <p className="mt-2 font-serif text-base leading-snug text-[#3a3a3a]">
          Reach out any time — we&rsquo;d love to hear about your celebration and
          show you how we can bring it to life.
        </p>

        <ul className="mt-4 space-y-1.5 font-serif text-base leading-snug text-[#3a3a3a]">
          <Row
            label="Call"
            items={site.contact.phones.map((p) => ({ text: p.display, href: p.href }))}
          />
          <Row
            label="Email"
            items={site.contact.emails.map((email) => ({ text: email, href: `mailto:${email}` }))}
          />
          <Row label="Address" items={[{ text: site.contact.address, href: site.contact.mapUrl }]} />
          {/* [PLACEHOLDER] real working hours */}
          <Row label="Hours" items={[{ text: "Mon–Sat, 10am – 7pm" }]} />
        </ul>

        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/contact" variant="primary">Contact us</Button>
          <a
            href={whatsappLink(site.contact.whatsapp, "Hi Ashraya Events!")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            💬 WhatsApp
          </a>
        </div>
      </Reveal>

      <Reveal delayIndex={1}>
        <div className="h-full overflow-hidden rounded-[var(--radius-xl2)] shadow-[var(--shadow-soft)]">
          <iframe
            src={site.contact.mapEmbedSrc}
            title="Ashraya Events location"
            className="h-full min-h-[12rem] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>
    </div>
  );
}

/** One labelled line; several values are separated by commas. */
function Row({ label, items }: { label: string; items: { text: string; href?: string }[] }) {
  return (
    <li className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
      <span className="w-20 flex-none text-xs font-semibold uppercase tracking-wider text-ink-soft">
        {label}
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">
        {items.map((item, i) => (
          <Fragment key={item.text}>
            {i > 0 && ", "}
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="hover:text-gold-dark"
              >
                {item.text}
              </a>
            ) : (
              item.text
            )}
          </Fragment>
        ))}
      </span>
    </li>
  );
}
