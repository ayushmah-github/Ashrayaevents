import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { getServices } from "@/lib/cms/content";
import Container from "@/components/ui/Container";
import Logo from "@/components/layout/Logo";
import ContactIcon, { type ContactIconName } from "@/components/ui/ContactIcon";
import SocialIcons from "@/components/layout/SocialIcons";

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/refund-and-cancellation", label: "Refund & Cancellation" },
  { href: "/packages-and-pricing", label: "Packages & Pricing" },
];

export default async function Footer() {
  const year = new Date().getFullYear();
  const services = await getServices();
  return (
    <footer className="site-copy border-t border-maroon/10 bg-[#eee0ce] text-ink">
      <Container className="pt-16 pb-28" size="wide">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.05fr_1.55fr] lg:gap-8 xl:gap-12">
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
              {services.map((s) => (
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
            <ul className="mt-5 space-y-3 text-[13px] xl:text-sm">
              {site.contact.phones.map((p) => (
                <ContactLine key={p.href} icon="phone" href={p.href}>
                  {p.display}
                </ContactLine>
              ))}
              {site.contact.emails.map((email) => (
                <ContactLine key={email} icon="mail" href={`mailto:${email}`}>
                  {email}
                </ContactLine>
              ))}
              <ContactLine icon="pin" href={site.contact.mapUrl}>
                {site.contact.address}
              </ContactLine>
            </ul>
          </div>
        </div>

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

function ContactLine({
  icon,
  href,
  children,
}: {
  icon: ContactIconName;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="flex items-center gap-2 hover:text-maroon xl:gap-3"
      >
        <ContactIcon name={icon} className="h-7 w-7 xl:h-8 xl:w-8" />
        <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
      </a>
    </li>
  );
}
