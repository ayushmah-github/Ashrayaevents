import { cn } from "@/lib/utils";

const paths = {
  phone: (
    <path d="M6.6 3.5H4.5a1 1 0 0 0-1 1.100C4.200 13 11 19.800 19.400 20.500a1 1 0 0 0 1.100-1v-2.700a1 1 0 0 0-.8-1l-3.200-.7a1 1 0 0 0-1 .4l-1 1.300a13 13 0 0 1-7.300-7.300l1.300-1a1 1 0 0 0 .4-1l-.7-3.200a1 1 0 0 0-1-.8Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

export type ContactIconName = keyof typeof paths;

/** Round gold-ringed icon used beside contact details. */
export default function ContactIcon({
  name,
  className,
}: {
  name: ContactIconName;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex flex-none items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-maroon",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-1/2 w-1/2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {paths[name]}
      </svg>
    </span>
  );
}
