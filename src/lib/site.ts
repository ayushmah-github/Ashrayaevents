/* ============================================================================
 * SITE CONFIG — Ashraya Events
 * ----------------------------------------------------------------------------
 * This is the ONE file to edit for brand/contact details. No layout code here,
 * just data. Swap the [PLACEHOLDER] values for the client's real information.
 * ========================================================================== */

export const site = {                                                 
  name: "Ashraya Events",
  // Brand tagline from the logo
  tagline: "A home for your events.",
  // Real logo artwork. Save the ivory/white logo as public/logo.png, then set
  // this to "/logo.png" — it will replace the A|E monogram in the navbar/footer.
  logoSrc: "",
  // Optional full-screen hero video (muted, autoplay). Drop a file at
  // public/video/hero.mp4 and set this to "/video/hero.mp4". Empty = photo slideshow.
  heroVideoSrc: "",
  description:
    "Ashraya Events is a wedding & event planning studio creating elegant, unforgettable celebrations — weddings, destination weddings, corporate events and private parties.",
  // Used for absolute URLs (OpenGraph, sitemap). Update at launch.
  url: "https://ashrayaevents.com",

  contact: {
    phones: [
      { display: "+91 98734 06063", href: "tel:+919873406063" },
      { display: "+91 93116 04511", href: "tel:+919311604511" },
    ],
    whatsapp: "919311604511", // digits only, country code first — for wa.me link
    emails: ["Ashrayaeventsbykaran@gmail.com", "Ashrayaeventsbymanish@gmail.com"],
    hours: "Every day, 10am – 7pm",
    city: "New Delhi",
    address: "101, NH-19, CRRI, Ishwar Nagar, Okhla, New Delhi, Delhi 110020",
    // The studio's Google Maps listing, used for the address link and the map
    mapUrl: "https://maps.google.com/maps?cid=3499704706273970934",
    mapEmbedSrc: "https://maps.google.com/maps?cid=3499704706273970934&output=embed",
  },

  social: {
    instagram: "https://www.instagram.com/ashrayaevents/",
    instagramHandle: "@ashrayaevents",
    // [PLACEHOLDER] real channel URL
    youtube: "https://www.youtube.com/@ashrayaevents",
    // Footer icons appear only for links that are filled in.
    facebook: "https://www.facebook.com/profile.php?id=61574859952683",
    x: "",
    linkedin: "",
    google: "",
    pinterest: "",
    // [PLACEHOLDER] link to the studio's Google Business reviews page
    googleReviews: "#",
  },

  /* -------------------------------------------------------------------------
   * Integrations (set these in .env.local — see .env.example)
   * ----------------------------------------------------------------------- */
  integrations: {
    // Formspree form endpoint, e.g. https://formspree.io/f/xxxxxx
    formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "",
    // SnapWidget / Behold / Elfsight embed URL for the Instagram feed
    instagramEmbedSrc: process.env.NEXT_PUBLIC_INSTAGRAM_EMBED_SRC || "",
  },

  // [PLACEHOLDER] real YouTube video IDs for the "Event Films" section
  youtubeVideoIds: ["dQw4w9WgXcQ", "9bZkp7q19f0", "M7lc1UVf-VE"],
};

// Primary navigation — order matters
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/destinations", label: "Destinations" },
  { href: "/portfolio", label: "Wedding Stories" },
  { href: "/blog", label: "Blogs" },
  { href: "/contact", label: "Contact Us" },
];

export type NavLink = (typeof navLinks)[number];
