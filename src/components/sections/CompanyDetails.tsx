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
    <div className="grid gap-10 lg:grid-cols-2">
      <Reveal>
        <p className="eyebrow text-gold-dark">Ashraya Events</p>
        <h2 className="mt-4 text-3xl text-[#262626] sm:text-4xl text-balance">
          A home for your events.
        </h2>
        <p className="mt-5 max-w-md font-serif text-base leading-relaxed text-[#3a3a3a]">
          Reach out any time — we&rsquo;d love to hear about your celebration and
          show you how we can bring it to life.
        </p>

        <ul className="mt-8 space-y-3 font-serif text-base leading-relaxed text-[#3a3a3a]">
          {site.contact.phones.map((p) => (
            <Row key={p.href} label="Call" value={p.display} href={p.href} />
          ))}
          {site.contact.emails.map((email) => (
            <Row key={email} label="Email" value={email} href={`mailto:${email}`} />
          ))}
          <Row label="Studio" value={site.contact.address} href={site.contact.mapUrl} />
          {/* [PLACEHOLDER] real working hours */}
          <Row label="Hours" value="Mon–Sat, 10am – 7pm" />
        </ul>

        <div className="mt-8 flex flex-wrap gap-4">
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
          {/* [PLACEHOLDER] real Google Maps embed in src/lib/site.ts */}
          <iframe
            src={site.contact.mapEmbedSrc}
            title="Ashraya Events location"
            className="h-full min-h-[22rem] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>
    </div>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <li className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
      <span className="w-20 flex-none text-xs font-semibold uppercase tracking-wider text-ink-soft">
        {label}
      </span>
      {href ? (
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="min-w-0 hover:text-gold-dark [overflow-wrap:anywhere]">{value}</a>
      ) : (
        <span>{value}</span>
      )}
    </li>
  );
}
