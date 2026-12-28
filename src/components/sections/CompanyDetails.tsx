import { Fragment, type ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Logo from "@/components/layout/Logo";

/**
 * Company details block — address, contact, hours + map. Sits near the foot of
 * the home page. All values come from src/lib/site.ts.
 */
export default function CompanyDetails() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
      <Reveal>
        {/* Same lockup as the navbar; its tagline is white there, maroon here. */}
        <Logo className="text-maroon [&_.font-nav]:text-maroon!" size="lg" showTagline />

        <ul className="mt-5 divide-y divide-gold/25 border-y border-gold/25 font-serif text-base font-medium leading-snug sm:text-lg text-[#262626]">
          <Row
            label="Call"
            icon={<path d="M6.6 3.5H4.5a1 1 0 0 0-1 1.100C4.200 13 11 19.800 19.400 20.500a1 1 0 0 0 1.100-1v-2.700a1 1 0 0 0-.8-1l-3.200-.7a1 1 0 0 0-1 .4l-1 1.300a13 13 0 0 1-7.300-7.300l1.300-1a1 1 0 0 0 .4-1l-.7-3.200a1 1 0 0 0-1-.8Z" />}
            items={site.contact.phones.map((p) => ({ text: p.display, href: p.href }))}
          />
          <Row
            label="Email"
            icon={
              <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </>
            }
            items={site.contact.emails.map((email) => ({ text: email, href: `mailto:${email}` }))}
          />
          <Row
            label="Address"
            icon={
              <>
                <path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </>
            }
            items={[{ text: site.contact.address, href: site.contact.mapUrl }]}
          />
          <Row
            label="Hours"
            icon={
              <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </>
            }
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
  icon: ReactNode;
  items: { text: string; href?: string }[];
}) {
  return (
    <li className="flex items-center gap-3 py-2.5 sm:gap-4">
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-maroon">
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          {icon}
        </svg>
      </span>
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
