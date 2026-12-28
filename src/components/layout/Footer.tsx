import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { getServices } from "@/lib/cms/content";
import { getDestinationPages } from "@/lib/cms/destination-pages";
import Container from "@/components/ui/Container";
import Logo from "@/components/layout/Logo";

export default async function Footer() {
  const year = new Date().getFullYear();
  const [services, cityPages] = await Promise.all([getServices(), getDestinationPages()]);
  const domesticPages = cityPages.filter((p) => p.region !== "International");
  const internationalPages = cityPages.filter((p) => p.region === "International");
  return (
    <footer className="site-copy border-t border-maroon/10 bg-[#eee0ce] text-ink">
      <Container className="pt-16 pb-28" size="wide">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo className="text-maroon" showTagline={false} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {site.tagline}
            </p>
            <div className="mt-6 flex gap-4">
              <SocialLink href={site.social.instagram} label="Instagram" />
              <SocialLink href={site.social.youtube} label="YouTube" />
              <SocialLink href={site.social.facebook} label="Facebook" />
            </div>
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

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-maroon/15 pt-8 text-xs text-ink-soft sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Crafted with care for unforgettable celebrations.</p>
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

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-maroon/30 text-xs font-medium text-maroon transition-colors hover:border-maroon hover:bg-maroon hover:text-cream"
    >
      {label[0]}
    </a>
  );
}
