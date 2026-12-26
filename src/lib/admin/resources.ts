/* ============================================================================
 * Admin resource definitions — one config per manageable content type.
 * Drives both the API (allow-listed tables) and the auto-generated admin forms.
 * ========================================================================== */

import { CATEGORY_NAMES } from "@/lib/store-data";

export type FieldType =
  | "text"
  | "textarea"
  | "markdown"
  | "number"
  | "slug"
  | "date"
  | "select"
  | "reference"
  | "image"
  | "media"
  | "list"
  | "imagelist"
  | "statlist"
  | "boolean"
  | "addonlist"
  | "faqlist";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  options?: string[];
  /** For type "reference": which table to pick a row from, and which of its
   *  columns to show as the option label (defaults to "title"). */
  referenceTable?: string;
  referenceLabel?: string;
  help?: string;
};

export type Resource = {
  table: string;
  label: string; // plural, for nav
  singular: string;
  /** Custom wording appended to the delete confirmation (e.g. to warn about
   *  cascading child rows). */
  deleteWarning?: string;
  singleton?: boolean;
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  fields: Field[];
  /** Hide from the main admin sidebar (still reachable via /admin/[table], e.g.
   *  when it's embedded inside a curated dashboard like /admin/about-editor). */
  hideFromNav?: boolean;
};

const CATEGORIES = ["Wedding", "Destination", "Corporate", "Birthday", "Décor"];
const POST_CATEGORIES = ["Weddings", "Destination", "Corporate", "Birthday", "Décor", "Tips"];

export const RESOURCES: Record<string, Resource> = {
  services: {
    table: "services",
    label: "Services",
    singular: "Service",
    titleField: "title",
    subtitleField: "short",
    imageField: "image",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug (URL id)", type: "slug", help: "lowercase, e.g. weddings" },
      { name: "short", label: "Short summary", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Image", type: "image" },
      { name: "features", label: "Key features", type: "list" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  portfolio_items: {
    table: "portfolio_items",
    label: "Portfolio / Stories",
    singular: "Portfolio item",
    titleField: "title",
    subtitleField: "category",
    imageField: "image",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "category", label: "Category", type: "select", options: CATEGORIES },
      { name: "location", label: "Location", type: "text" },
      { name: "image", label: "Image", type: "image" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  testimonials: {
    table: "testimonials",
    label: "Testimonials",
    singular: "Testimonial",
    titleField: "name",
    subtitleField: "event",
    fields: [
      { name: "name", label: "Client name", type: "text" },
      { name: "event", label: "Event type", type: "text" },
      { name: "location", label: "Location", type: "text" },
      { name: "rating", label: "Rating (1–5)", type: "number" },
      { name: "quote", label: "Quote", type: "textarea" },
      { name: "is_featured", label: "Feature on About page", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  faqs: {
    table: "faqs",
    label: "FAQs",
    singular: "FAQ",
    titleField: "question",
    fields: [
      { name: "question", label: "Question", type: "text" },
      { name: "answer", label: "Answer", type: "textarea" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  posts: {
    table: "posts",
    label: "Blog Posts",
    singular: "Blog post",
    titleField: "title",
    subtitleField: "category",
    imageField: "cover_image",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug (URL id)", type: "slug" },
      { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "category", label: "Category", type: "select", options: POST_CATEGORIES },
      { name: "cover_image", label: "Cover image", type: "image" },
      { name: "author", label: "Author", type: "text" },
      { name: "published_at", label: "Published date", type: "date" },
      { name: "body", label: "Body (Markdown)", type: "markdown", help: "Tip: use the AI Blog Assistant at /tools/blog-assistant." },
    ],
  },
  decorations: {
    table: "decorations",
    label: "Decorations",
    singular: "Decoration",
    titleField: "title",
    subtitleField: "category",
    imageField: "images",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug (URL id)", type: "slug" },
      { name: "category", label: "Category", type: "select", options: CATEGORY_NAMES },
      { name: "city", label: "City", type: "text" },
      { name: "area", label: "Area", type: "text" },
      { name: "price", label: "Price (₹)", type: "number" },
      { name: "discount", label: "Discount (%)", type: "number" },
      { name: "theme", label: "Theme", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "images", label: "Gallery images", type: "imagelist" },
      { name: "included_items", label: "Included items", type: "list" },
      { name: "addons", label: "Optional add-ons", type: "addonlist" },
      { name: "faqs", label: "FAQs", type: "faqlist" },
      { name: "rating", label: "Rating (0–5)", type: "number" },
      { name: "availability", label: "Available for booking", type: "boolean" },
      { name: "featured", label: "Featured on store home", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  decoration_categories: {
    table: "decoration_categories",
    label: "Decoration Categories",
    singular: "Category",
    titleField: "name",
    imageField: "image",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "slug", label: "Slug", type: "slug" },
      { name: "image", label: "Image", type: "image" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  cities: {
    table: "cities",
    label: "Cities",
    singular: "City",
    titleField: "name",
    imageField: "image",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "slug", label: "Slug", type: "slug" },
      { name: "image", label: "Image (optional)", type: "image" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  home_categories: {
    table: "home_categories",
    label: "Home · Wedding Categories",
    singular: "Category card",
    titleField: "title",
    subtitleField: "description",
    imageField: "image",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "text" },
      { name: "image", label: "Image", type: "image" },
      { name: "tint", label: "Card colour (hex, e.g. #F2E9DC)", type: "text" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  service_tiles: {
    table: "service_tiles",
    label: "Home · Service Tiles",
    singular: "Service tile",
    titleField: "title",
    imageField: "image",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "image", label: "Image", type: "image" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  inspiration_frames: {
    table: "inspiration_frames",
    label: "Home · Inspiration Frames",
    singular: "Inspiration frame",
    titleField: "title",
    subtitleField: "tab",
    imageField: "image",
    fields: [
      { name: "title", label: "Caption", type: "text" },
      { name: "tab", label: "Tab", type: "select", options: ["Haldi", "Mehndi", "Festivities", "Wedding", "Reception"] },
      { name: "image", label: "Image", type: "image" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  team_members: {
    table: "team_members",
    label: "About · Team",
    singular: "Team member",
    titleField: "name",
    subtitleField: "role",
    imageField: "image",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "role", label: "Role", type: "text" },
      { name: "bio", label: "Bio (shown in profile popup)", type: "textarea" },
      { name: "image", label: "Photo", type: "image" },
      { name: "linkedin_url", label: "LinkedIn / social URL", type: "text" },
      { name: "is_active", label: "Show on About page", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  awards: {
    table: "awards",
    label: "Home · Awards / As seen in",
    singular: "Award",
    titleField: "name",
    imageField: "image",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "image", label: "Logo (optional)", type: "image" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  core_values: {
    table: "core_values",
    label: "About · Core Values",
    singular: "Value",
    titleField: "title",
    subtitleField: "description",
    hideFromNav: true,
    fields: [
      { name: "icon", label: "Icon", type: "select", options: ["heart", "shield", "wallet", "sparkles", "star", "compass", "gem", "leaf"] },
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  destination_pages: {
    table: "destination_pages",
    label: "Destination Pages",
    singular: "City page",
    titleField: "city",
    subtitleField: "slug",
    imageField: "hero_image",
    hideFromNav: true,
    deleteWarning: "This also deletes every content block and FAQ on this page.",
    fields: [
      { name: "city", label: "City / destination name (e.g. Delhi NCR)", type: "text" },
      { name: "slug", label: "URL slug (e.g. wedding-planner-in-delhi-ncr)", type: "slug", help: "The page will live at yoursite.com/<slug>" },
      { name: "region", label: "Region", type: "select", options: ["Domestic", "International"] },
      { name: "hero_title", label: "Hero headline", type: "text" },
      { name: "hero_body", label: "Hero intro paragraph", type: "textarea" },
      { name: "hero_image", label: "Hero background image", type: "image" },
      { name: "gallery_images", label: "Photo strip (mid-page)", type: "imagelist" },
      { name: "office_name", label: "Office name (optional)", type: "text" },
      { name: "office_address", label: "Office address (optional)", type: "textarea" },
      { name: "office_phone", label: "Office phone (optional)", type: "text" },
      { name: "seo_title", label: "SEO title", type: "text" },
      { name: "seo_description", label: "SEO description", type: "textarea" },
      { name: "is_published", label: "Published (live)", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  destination_page_blocks: {
    table: "destination_page_blocks",
    label: "Destination Pages · Content Blocks",
    singular: "Content block",
    titleField: "heading",
    subtitleField: "layout",
    imageField: "image",
    hideFromNav: true,
    fields: [
      { name: "page_id", label: "City page", type: "reference", referenceTable: "destination_pages", referenceLabel: "city" },
      { name: "heading", label: "Heading", type: "text" },
      { name: "body", label: "Body text", type: "textarea" },
      { name: "bullets", label: "Bullet list (one per line)", type: "textarea", help: "Leave blank for no list. Each line becomes one bullet point." },
      { name: "image", label: "Image (used by the image layouts)", type: "image" },
      { name: "layout", label: "Layout", type: "select", options: ["text", "bullets", "image-left", "image-right", "highlight"] },
      { name: "is_active", label: "Show on the page", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  destination_page_faqs: {
    table: "destination_page_faqs",
    label: "Destination Pages · FAQs",
    singular: "FAQ",
    titleField: "question",
    hideFromNav: true,
    fields: [
      { name: "page_id", label: "City page", type: "reference", referenceTable: "destination_pages", referenceLabel: "city" },
      { name: "question", label: "Question", type: "text" },
      { name: "answer", label: "Answer", type: "textarea" },
      { name: "is_active", label: "Show on the page", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  founders: {
    table: "founders",
    label: "About · Founders",
    singular: "Founder",
    titleField: "name",
    subtitleField: "role",
    imageField: "image",
    hideFromNav: true,
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "role", label: "Role / title (e.g. \"Co-Founder & Client Experience\")", type: "text" },
      { name: "image", label: "Photo", type: "image" },
      { name: "bio", label: "Bio", type: "textarea" },
      { name: "is_active", label: "Show on the page", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  about_stats: {
    table: "about_stats",
    label: "About · Stats",
    singular: "Stat",
    titleField: "label",
    subtitleField: "value",
    hideFromNav: true,
    fields: [
      { name: "label", label: "Label (e.g. Celebrations planned)", type: "text" },
      { name: "value", label: "Value (numeric, e.g. 250)", type: "text", help: "Just the number — animates counting up on the About page." },
      { name: "prefix_suffix", label: "Suffix (e.g. +)", type: "text" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  recognitions: {
    table: "recognitions",
    label: "About · Recognitions / Awards",
    singular: "Recognition",
    titleField: "text",
    hideFromNav: true,
    fields: [
      { name: "text", label: "Citation (e.g. \"Best Wedding Planner 2026 — WeddingWire India\")", type: "text" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  destinations: {
    table: "destinations",
    label: "About · Destinations",
    singular: "Destination",
    titleField: "name",
    subtitleField: "region",
    hideFromNav: true,
    fields: [
      { name: "name", label: "City / place name", type: "text" },
      { name: "region", label: "Region", type: "select", options: ["Domestic", "International"] },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  how_it_works_steps: {
    table: "how_it_works_steps",
    label: "How It Works · Steps",
    singular: "Step",
    titleField: "title",
    subtitleField: "slug",
    hideFromNav: true,
    deleteWarning: "This also deletes every content item nested under this step.",
    fields: [
      { name: "title", label: "Title (e.g. \"Introductory Call\")", type: "text" },
      { name: "slug", label: "Slug (anchor link, e.g. introductory-call)", type: "slug" },
      { name: "nav_label", label: "Nav label (optional — defaults to Title)", type: "text" },
      { name: "icon", label: "Icon", type: "select", options: ["heart", "shield", "wallet", "sparkles", "star", "compass", "gem", "leaf"] },
      { name: "pull_quote", label: "Pull-quote (optional, shown at the end of this step)", type: "textarea" },
      { name: "is_active", label: "Show on the page", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  how_it_works_step_items: {
    table: "how_it_works_step_items",
    label: "How It Works · Step Content Items",
    singular: "Content item",
    titleField: "heading",
    subtitleField: "step_id",
    imageField: "image",
    hideFromNav: true,
    fields: [
      { name: "step_id", label: "Step", type: "reference", referenceTable: "how_it_works_steps", referenceLabel: "title" },
      { name: "heading", label: "Heading", type: "text" },
      { name: "body", label: "Body text", type: "textarea" },
      { name: "image", label: "Image (optional)", type: "image" },
      { name: "cta_label", label: "CTA label (optional)", type: "text" },
      { name: "cta_url", label: "CTA link (optional — leave blank to open the enquiry form)", type: "text" },
      { name: "is_active", label: "Show on the page", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  how_it_works_team_roles: {
    table: "how_it_works_team_roles",
    label: "How It Works · Team Roles",
    singular: "Role",
    titleField: "title",
    subtitleField: "description",
    imageField: "image",
    hideFromNav: true,
    fields: [
      { name: "title", label: "Role title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "icon", label: "Icon (used if no photo)", type: "select", options: ["heart", "shield", "wallet", "sparkles", "star", "compass", "gem", "leaf"] },
      { name: "image", label: "Photo (optional)", type: "image" },
      { name: "is_active", label: "Show on the page", type: "boolean" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  page_banners: {
    table: "page_banners",
    label: "Page Banners",
    singular: "Page banner",
    titleField: "page",
    subtitleField: "title",
    imageField: "image",
    fields: [
      {
        name: "page",
        label: "Page",
        type: "select",
        options: ["About", "How It Works", "Destinations", "Our Work", "Blogs", "Contact", "Services", "Decorations", "Testimonials", "Estimate"],
      },
      { name: "image", label: "Banner image", type: "image" },
      { name: "title", label: "Title (optional override)", type: "text" },
      { name: "subtitle", label: "Subtitle (optional override)", type: "text" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  process_steps: {
    table: "process_steps",
    label: "How It Works · Steps",
    singular: "Step",
    titleField: "title",
    subtitleField: "step",
    fields: [
      { name: "step", label: "Step number (e.g. 01)", type: "text" },
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "sort_order", label: "Order", type: "number" },
    ],
  },
  site_settings: {
    table: "site_settings",
    label: "Home / Site Settings",
    singular: "Site settings",
    singleton: true,
    titleField: "tagline",
    fields: [
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "hero_images", label: "Hero slideshow images", type: "imagelist" },
      { name: "intro_title", label: "Intro heading (home)", type: "textarea", help: "The big 'Experience royal elegance…' heading." },
      { name: "intro_body", label: "Intro paragraph (home)", type: "textarea" },
      { name: "intro_image_1", label: "Intro image 1 (top-left)", type: "image" },
      { name: "intro_image_2", label: "Intro image 2 (centre)", type: "image" },
      { name: "story_title", label: "Story heading", type: "text" },
      { name: "story_body", label: "Story text", type: "textarea" },
      { name: "stats", label: "Headline stats", type: "statlist" },
      { name: "collage_images", label: "Home collage photos (grid — upload each tile)", type: "imagelist", help: "Add as many photos as you like, in order — the grid grows to fit them. The \"Celebrating Love\" text tile stays fixed near the top of the grid." },
      { name: "collage_image", label: "OR: single ready-made collage banner", type: "image", help: "Only used if the grid above is empty — one pre-made image spanning the whole section instead of a tiled grid." },
      { name: "about_image", label: "About page image", type: "image" },
      { name: "hero_video", label: "Hero background video URL (optional)", type: "text", help: "e.g. a public .mp4 URL. Leave blank for the photo slideshow." },
      { name: "video_poster", label: "Film band photo or video", type: "media", help: "Upload a photo, or an MP4 / WebM video that plays on repeat without sound. Keep videos short (under 50 MB), then press Save." },
      { name: "youtube_ids", label: "Testimonial YouTube videos", type: "list", help: "Paste the full YouTube link (e.g. https://youtu.be/abc123) — one per row." },
      { name: "instagram_posts", label: "Instagram posts", type: "list", help: "Paste Instagram post/reel links (e.g. https://www.instagram.com/p/xxxx/) — one per row." },
      { name: "instagram_embed", label: "Instagram widget embed URL (optional)", type: "text", help: "Advanced: a SnapWidget/Behold embed URL. Leave blank if using the posts above." },
    ],
  },
};

export const TABLES = Object.keys(RESOURCES);
export const isValidTable = (t: string): boolean => TABLES.includes(t);
