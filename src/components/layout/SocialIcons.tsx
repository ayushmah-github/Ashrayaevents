import { site } from "@/lib/site";

/** Glyphs on a 24×24 grid. An icon appears once its link is set in lib/site.ts. */
const icons: { key: keyof typeof site.social; label: string; glyph: React.ReactNode }[] = [
  {
    key: "facebook",
    label: "Facebook",
    glyph: (
      <path d="M12 2a10 10 0 0 0-1.6 19.900v-7H7.9V12h2.500V9.800c0-2.500 1.500-3.900 3.800-3.900 1.100 0 2.200.2 2.200.2v2.500h-1.300c-1.200 0-1.600.8-1.600 1.600V12h2.800l-.4 2.900h-2.300v7A10 10 0 0 0 12 2Z" />
    ),
  },
  {
    key: "x",
    label: "X",
    glyph: <path d="M3 3h5l4.300 5.800L17.400 3H20l-6.500 7.500L21.500 21h-5l-4.700-6.300L6.300 21H3.700l6.900-8Zm3.300 1.700 11 14.600h1.400L7.700 4.700Z" />,
  },
  {
    key: "instagram",
    label: "Instagram",
    glyph: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.3" cy="6.7" r="1.3" />
      </>
    ),
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    glyph: <path d="M3 3h18v18H3Zm3 7v8h2.700v-8Zm1.300-4a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200ZM11 10v8h2.700v-4.200c0-2 2.600-2.200 2.600 0V18H19v-5c0-3.700-4-3.500-5.300-1.700V10Z" fillRule="evenodd" />,
  },
  {
    key: "google",
    label: "Google",
    glyph: <path d="M21.6 10.2H12v3.900h5.500c-.5 2.500-2.600 3.900-5.500 3.900a6 6 0 1 1 0-12c1.500 0 2.800.5 3.900 1.400l2.900-2.900A10 10 0 1 0 12 22c5.800 0 9.800-4 9.800-9.800 0-.7-.1-1.400-.2-2Z" />,
  },
  {
    key: "youtube",
    label: "YouTube",
    glyph: <path d="M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm5 3.800v6.400l5.500-3.200Z" fillRule="evenodd" />,
  },
  {
    key: "pinterest",
    label: "Pinterest",
    glyph: <path d="M12 2a10 10 0 0 0-3.6 19.300c-.1-.8-.2-2 0-2.900l1.200-5s-.3-.6-.3-1.500c0-1.400.8-2.400 1.800-2.400.9 0 1.300.6 1.300 1.400 0 .9-.5 2.100-.8 3.300-.2 1 .5 1.800 1.500 1.800 1.800 0 3.100-1.900 3.100-4.600 0-2.400-1.700-4.100-4.200-4.100-2.800 0-4.500 2.100-4.500 4.300 0 .9.3 1.800.7 2.300.1.100.1.200.1.300l-.3 1.100c0 .2-.1.200-.3.1-1.3-.6-2-2.400-2-3.900 0-3.200 2.300-6.100 6.600-6.100 3.500 0 6.200 2.500 6.200 5.800 0 3.500-2.200 6.200-5.200 6.200-1 0-2-.5-2.300-1.100l-.6 2.400c-.2.9-.8 2-1.200 2.600A10 10 0 1 0 12 2Z" />,
  },
];

export default function SocialIcons() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-9">
      {icons.map(({ key, label, glyph }) =>
        site.social[key] ? (
          <li key={key}>
            <a
              href={site.social[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="block text-ink transition-colors hover:text-maroon"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
                {glyph}
              </svg>
            </a>
          </li>
        ) : null,
      )}
    </ul>
  );
}
