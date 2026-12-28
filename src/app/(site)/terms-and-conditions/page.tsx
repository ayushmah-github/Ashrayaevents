import type { Metadata } from "next";
import PolicyPage from "@/components/layout/PolicyPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function Page() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      intro="These terms apply to your use of this website. Services for a particular event are governed by the written agreement we make with you."
      sections={[
        {
          heading: "Information on this website",
          body: [
            "Content is provided for general information and may change. Venue and destination names and photographs help you explore options; they do not mean that a venue is available or that it is partnered with or endorses Ashraya Events.",
          ],
        },
        {
          heading: "Estimates and bookings",
          body: [
            "Figures from the online estimate tool are indicative only and are not a quotation or an offer. A booking is confirmed only when its scope, fees and payment schedule have been agreed in writing.",
          ],
        },
        {
          heading: "Content and trademarks",
          body: [
            "Text, branding and images on this website belong to Ashraya Events or their respective owners and may not be reused without permission.",
          ],
        },
        {
          heading: "Governing law",
          body: ["These terms are governed by the laws of India, and disputes fall under the courts of New Delhi."],
        },
      ]}
    />
  );
}
