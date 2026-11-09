import Link from "next/link";
import { RESOURCES } from "@/lib/admin/resources";
import LogoutButton from "./LogoutButton";

type NavItem = { href: string; label: string; key: string };

/** The curated editors, then every resource table that isn't hidden. */
function navItems(): NavItem[] {
  return [
    { href: "/admin", label: "Dashboard", key: "dashboard" },
    { href: "/admin/about-editor", label: "About Page Editor", key: "about-editor" },
    { href: "/admin/how-it-works-editor", label: "How It Works Editor", key: "how-it-works-editor" },
    {
      href: "/admin/destination-pages-editor",
      label: "Destination Pages",
      key: "destination-pages-editor",
    },
    ...Object.values(RESOURCES)
      .filter((r) => !r.hideFromNav)
      .map((r) => ({ href: `/admin/${r.table}`, label: r.label, key: r.table })),
  ];
}

/** Sidebar + top bar used by all authenticated admin pages. */
export default function AdminShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: string;
}) {
  const items = navItems();
  // The curated editors sit above a divider, the resource tables below it.
  const dividerAfter = "destination-pages-editor";

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl">
      {/* Sidebar (desktop) */}
      <aside className="hidden w-64 flex-none flex-col bg-maroon-dark p-6 text-cream md:flex">
        <Link href="/admin" className="font-serif text-2xl">
          Ashraya <span className="text-gold">Admin</span>
        </Link>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {items.map((item) => (
            <div key={item.key}>
              <SideLink href={item.href} label={item.label} active={active === item.key} />
              {item.key === dividerAfter && <div className="my-3 h-px bg-cream/10" />}
            </div>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-3 border-t border-cream/10 pt-5">
          <Link href="/" target="_blank" className="text-xs text-cream/70 hover:text-gold">
            View website ↗
          </Link>
          <LogoutButton />
        </div>
      </aside>

      {/* Main */}
      <main className="w-full flex-1 bg-cream md:w-auto">
        {/* Mobile top bar — <details> keeps this a server component, no JS needed */}
        <details className="group bg-maroon-dark text-cream md:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-3.5 [&::-webkit-details-marker]:hidden">
            <Link href="/admin" className="font-serif text-lg">
              Ashraya <span className="text-gold">Admin</span>
            </Link>
            <span className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-cream/70 group-open:hidden">
                Menu
              </span>
              <span className="hidden text-xs uppercase tracking-widest text-cream/70 group-open:inline">
                Close
              </span>
              <span aria-hidden className="flex h-9 w-9 flex-col items-center justify-center gap-1">
                <span className="h-0.5 w-5 bg-current" />
                <span className="h-0.5 w-5 bg-current group-open:opacity-0" />
                <span className="h-0.5 w-5 bg-current" />
              </span>
            </span>
          </summary>

          <nav className="max-h-[70vh] overflow-y-auto border-t border-cream/10 px-3 pb-4 pt-2">
            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`block rounded-lg px-4 py-3 text-sm transition-colors ${
                  active === item.key
                    ? "bg-maroon text-cream"
                    : "text-cream/80 hover:bg-maroon/60 hover:text-cream"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between border-t border-cream/10 px-4 pt-4">
              <Link href="/" target="_blank" className="text-xs text-cream/70 hover:text-gold">
                View website ↗
              </Link>
              <LogoutButton />
            </div>
          </nav>
        </details>

        <div className="p-5 sm:p-8 lg:p-10">{children}</div>
      </main>
    </div>
  );
}

function SideLink({ href, label, active }: { href: string; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
        active ? "bg-maroon text-cream" : "text-cream/80 hover:bg-maroon/60 hover:text-cream"
      }`}
    >
      {label}
    </Link>
  );
}
