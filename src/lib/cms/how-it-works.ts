/* ============================================================================
 * "How It Works" page CMS — the 4-step journey (steps + nested content items)
 * and team-role cards. Managed from /admin/how-it-works-editor.
 * ========================================================================== */
import { cache } from "react";
import { supabasePublic } from "@/lib/supabase/client";
import {
  howItWorksSteps as fbSteps,
  howItWorksTeamRoles as fbRoles,
  type HowItWorksStep,
  type HowItWorksTeamRole,
} from "@/lib/content";

/* eslint-disable @typescript-eslint/no-explicit-any */

// Stock photo each item was first seeded with, and the team's own photo for it.
// A database row still holding the stock one gets the team's photo; an image
// uploaded in the admin is kept.
const TEAM_PHOTOS: Record<string, [stock: string, file: string]> = {
  "We Review Your Enquiry": ["photo-1519741497674-611481863552", "introductory-call"],
  "Discovery Consultation": ["photo-1511578314322-379afb476865", "discovery-consultation"],
  "Personalized Proposal": ["photo-1522673607200-164d1b6ce486", "personalized-proposal"],
  "Confirmation & Onboarding": ["photo-1533928298208-27ff66555d8d", "confirmation-onboarding"],
  "Vision & Design": ["photo-1478146896981-b80fe463b330", "vision-design"],
  "Planning & Coordination": ["photo-1606216794074-735e91aa2c92", "setup-team"],
  "Seamless Execution": ["photo-1583939003579-730e3918a45a", "wedding-day"],
  "Post-Wedding Wrap-up": ["photo-1520854221256-17451cc331bf", "post-wedding"],
};

function itemImage(heading: string, image?: string) {
  const team = TEAM_PHOTOS[heading];
  if (team && (!image || image.includes(team[0]))) return `/how-it-works/${team[1]}.jpg`;
  return image || undefined;
}

/** Steps with their active content items nested, in display order. */
export const getHowItWorksSteps = cache(async (): Promise<HowItWorksStep[]> => {
  if (!supabasePublic) return fbSteps;

  const { data: steps } = await supabasePublic
    .from("how_it_works_steps")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (!steps || !steps.length) return fbSteps;

  const { data: items } = await supabasePublic
    .from("how_it_works_step_items")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  return steps.map((s: any) => ({
    title: s.title,
    slug: s.slug,
    navLabel: s.nav_label || undefined,
    icon: s.icon || undefined,
    pullQuote: s.pull_quote || undefined,
    items: (items || [])
      .filter((i: any) => i.step_id === s.id)
      .map((i: any) => ({
        heading: i.heading,
        body: i.body ?? "",
        image: itemImage(i.heading, i.image),
        ctaLabel: i.cta_label || undefined,
        ctaUrl: i.cta_url || undefined,
      })),
  }));
});

export const getHowItWorksTeamRoles = cache(async (): Promise<HowItWorksTeamRole[]> => {
  if (!supabasePublic) return fbRoles;
  const { data } = await supabasePublic
    .from("how_it_works_team_roles")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (!data || !data.length) return fbRoles;
  return data.map((r: any) => ({
    title: r.title,
    description: r.description ?? "",
    icon: r.icon || undefined,
    image: r.image || undefined,
  }));
});
