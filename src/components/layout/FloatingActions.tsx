"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn, whatsappLink } from "@/lib/utils";

const circle =
  "flex h-12 w-12 items-center justify-center rounded-full text-white shadow-[var(--shadow-soft)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-14 sm:w-14";

/** Bottom-right shortcuts: back to top, WhatsApp, call and Contact Us. */
export default function FloatingActions() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-[55] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={cn(circle, "bg-black", !scrolled && "invisible")}
      >
        <Icon>
          <path d="M12 20V4m-7 7 7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2" />
        </Icon>
      </button>

      <div className="flex items-center gap-2 sm:gap-3">
        <a
          href={whatsappLink(site.contact.whatsapp, "Hi Ashraya Events! I'd love to plan an event.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={cn(circle, "bg-[#25D366]")}
        >
          <Icon>
            <path
              d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M9 7.6c.3 0 .5 0 .7.5l.8 1.9c.1.3-.4.9-.7 1.2.8 1.6 2 2.800 3.6 3.500.3-.3.800-1 1.100-.9l1.900.9c.2.6-.3 1.700-1.400 2-1.100.3-3 0-5-1.800-1.800-1.700-2.700-3.500-2.500-4.800.2-1.300 1-2.5 1.5-2.500Z"
              fill="currentColor"
            />
          </Icon>
        </a>
        <a
          href={site.contact.phones[0].href}
          aria-label={`Call ${site.contact.phones[0].display}`}
          className={cn(circle, "bg-[#5f2532]")}
        >
          <Icon>
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.3 0 .7-.2 1Z"
              fill="currentColor"
            />
          </Icon>
        </a>
        <Link
          href="/contact"
          className="flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#2b3a5c] px-5 font-nav text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition-transform hover:scale-105 sm:h-14 sm:px-7 sm:text-base"
        >
          <Icon>
            <path d="M3 5h18v14H3Z" fill="currentColor" />
            <path d="m4 7 8 6 8-6" fill="none" stroke="#2b3a5c" strokeWidth="1.8" />
          </Icon>
          Contact Us
        </Link>
      </div>
    </div>
  );
}

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 flex-none" aria-hidden>
      {children}
    </svg>
  );
}
