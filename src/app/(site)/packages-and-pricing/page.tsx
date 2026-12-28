import type { Metadata } from "next";
import PolicyPage from "@/components/layout/PolicyPage";

export const metadata: Metadata = { title: "Packages & Pricing" };

export default function Page() {
  return (
    <PolicyPage
      title="Packages & Pricing"
      intro="We price each wedding around what you need, so that you pay for your celebration rather than a fixed bundle."
      sections={[
        {
          heading: "What we can plan",
          body: [
            "Destination and venue selection, design and décor, vendor management, hospitality, logistics and on-ground execution. Choose full planning or the parts you want help with.",
          ],
        },
        {
          heading: "What affects the price",
          body: [
            "Destination, venue, dates and season, number of guests, number of functions, and the style of décor and hospitality you want.",
          ],
        },
        {
          heading: "Getting your proposal",
          body: [
            "Send us your date, guest count, preferred destinations and budget range through the Contact page, and we will prepare a proposal.",
          ],
        },
      ]}
    />
  );
}
