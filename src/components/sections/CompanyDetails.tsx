import { Fragment } from "react";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Logo from "@/components/layout/Logo";
import ContactIcon, { type ContactIconName } from "@/components/ui/ContactIcon";

/**
 * Company details block — address, contact, hours + map. Sits near the foot of
 * the home page. All values come from src/lib/site.ts.
 */
export default function CompanyDetails() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
      <Reveal>
        {/* Same lockup as the navbar, in black on this light background. */}
        <Logo className="text-black [&_.font-nav]:text-black!" size="lg" showTagline />

        <ul className="mt-5 divide-y divide-gold/25 border-y border-gold/25 font-serif text-[13px] font-medium leading-snug text-[#262626]">
          <Row
            label="Call"
            icon="phone"
            items={site.contact.phones.map((p) => ({ text: p.display, href: p.href }))}
          />
          <Row
            label="Email"
            icon="mail"
            items={site.contact.emails.map((email) => ({ text: email, href: `mailto:${email}` }))}
          />
          <Row
            label="Address"
            icon="pin"
            items={[{ text: site.contact.address, href: site.contact.mapUrl }]}
          />
          <Row
            label="Hours"
            icon="clock"
            items={[{ text: "Every day, 10am – 7pm" }]}
          />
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

/** One line with an icon; several values are separated by commas. */
function Row({
  label,
  icon,
  items,
}: {
  label: string;
  icon: ContactIconName;
  items: { text: string; href?: string }[];
}) {
  return (
    <li className="flex items-center gap-3 py-2.5 sm:gap-4">
      <ContactIcon name={icon} className="h-10 w-10" />
      <span className="sr-only">{label}: </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">
        {items.map((item, i) => (
          <Fragment key={item.text}>
            {i > 0 && ", "}
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="transition-colors hover:text-maroon"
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
