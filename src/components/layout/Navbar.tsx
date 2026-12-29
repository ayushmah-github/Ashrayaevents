"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";
import Logo from "@/components/layout/Logo";

/**
 * Shaandaar-style header: white logo + white uppercase links, fixed to the top
 * and always visible. Transparent (with a soft dark scrim) over the hero, and a
 * neutral dark bar once scrolled so the white text stays readable.
 */
export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // The About page has its own look: a page-coloured bar with black logo and links.
  const light = pathname === "/about";
  // These pages open on a cream background rather than a banner, so the white
  // logo and links need a solid bar behind them.
  const solid =
    [
      "/privacy-policy",
      "/terms-and-conditions",
      "/refund-and-cancellation",
      "/packages-and-pricing",
    ].includes(pathname) ||
    pathname.startsWith("/blog/") ||
    pathname.startsWith("/decorations/") ||
    pathname.startsWith("/tools/");

  // Only visible at the very top of the page; hides as soon as you scroll.
  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out",
        light
          ? "bg-cream text-black"
          : open || solid
            ? "bg-ink/95 text-cream backdrop-blur-md"
            : "bg-gradient-to-b from-black/50 via-black/15 to-transparent text-cream",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <nav className="flex w-full items-center justify-between px-5 py-4 sm:px-8 min-[700px]:flex-col min-[700px]:gap-3 xl:flex-row">
        <Logo
          className={light ? "text-black [&_.font-nav]:text-black!" : "text-cream"}
          size="lg"
          showTagline
        />

        {/* Desktop links */}
        <ul className="font-nav hidden flex-wrap items-center justify-center gap-x-5 gap-y-2 min-[700px]:flex xl:gap-8">
          {navLinks.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "inline-block text-[11px] font-medium uppercase tracking-[0.1em] lg:text-[12px] lg:tracking-[0.16em] xl:text-[13px] transition-colors",
                    light
                      ? cn("hover:text-maroon", active ? "text-maroon" : "text-black")
                      : cn("hover:text-gold", active ? "text-gold" : "text-cream/90"),
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 min-[700px]:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className={cn("h-0.5 w-6 bg-current transition-all", open && "translate-y-2 rotate-45")} />
          <span className={cn("h-0.5 w-6 bg-current transition-all", open && "opacity-0")} />
          <span className={cn("h-0.5 w-6 bg-current transition-all", open && "-translate-y-2 -rotate-45")} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "overflow-hidden min-[700px]:hidden",
              light ? "bg-cream" : "bg-ink/95",
            )}
          >
            <ul className="font-nav flex flex-col gap-1 px-1 pb-6 pt-2 sm:px-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.12em]",
                      light
                        ? "text-black hover:bg-black/5 hover:text-maroon"
                        : "text-cream/90 hover:bg-white/10 hover:text-gold",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
