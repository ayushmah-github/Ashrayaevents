import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { getServices } from "@/lib/cms/content";
import { getDestinationPages } from "@/lib/cms/destination-pages";
import Container from "@/components/ui/Container";
import Logo from "@/components/layout/Logo";
import SocialIcons from "@/components/layout/SocialIcons";

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/refund-and-cancellation", label: "Refund & Cancellation" },
  { href: "/packages-and-pricing", label: "Packages & Pricing" },
  { href: "/photo-credits", label: "Photo Credits" },
];

export default async function Footer() {
  const year = new Date().getFullYear();
  const [services, cityPages] = await Promise.all([getServices(), getDestinationPages()]);
  const domesticPages = cityPages.filter((p) => p.region !== "International");
  const internationalPages = cityPages.filter((p) => p.region === "International");
  return (
    <footer className="site-copy border-t border-maroon/10 bg-[#eee0ce] text-ink">
      <Container className="pt-16 pb-28" size="wide">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-8 xl:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            {/* Same lockup as the navbar; its tagline is white there, maroon on beige. */}
            <Logo className="text-maroon [&_.font-nav]:text-maroon! [&_.font-signature]:whitespace-nowrap" size="lg" showTagline />
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-maroon">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-maroon">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-maroon">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.slice(0, 5).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="transition-colors hover:text-maroon"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-maroon">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {site.contact.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="hover:text-maroon">
                    {p.display}
                  </a>
                </li>
              ))}
              {site.contact.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="break-all hover:text-maroon">
                    {email}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft hover:text-maroon"
                >
                  {site.contact.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* City / destination landing pages */}
        {(domesticPages.length > 0 || internationalPages.length > 0) && (
          <div className="mt-12 grid gap-10 border-t border-maroon/15 pt-10 sm:grid-cols-2">
            {domesticPages.length > 0 && (
              <CityLinks title="Wedding planning in India" pages={domesticPages} />
            )}
            {internationalPages.length > 0 && (
              <CityLinks title="International weddings" pages={internationalPages} />
            )}
          </div>
        )}

        <div className="mt-14 border-t border-maroon/15 pt-8 text-center">
          <p className="text-base text-ink">
            © {year} Copyright by {site.name}. All Rights Reserved.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-y-3 text-sm">
            {legalLinks.map((l) => (
              <li key={l.href} className="border-maroon/25 px-4 sm:border-l sm:first:border-l-0">
                <Link href={l.href} className="hover:text-maroon">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <SocialIcons />
          </div>
        </div>
      </Container>
    </footer>
  );
}

function CityLinks({
  title,
  pages,
}: {
  title: string;
  pages: { slug: string; city: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-widest text-maroon">{title}</h3>
      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 text-sm">
        {pages.map((p) => (
          <li key={p.slug}>
            <Link href={`/${p.slug}`} className="transition-colors hover:text-maroon">
              {p.city}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
