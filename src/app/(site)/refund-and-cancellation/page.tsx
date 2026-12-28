import type { Metadata } from "next";
import PolicyPage from "@/components/layout/PolicyPage";

export const metadata: Metadata = { title: "Refund & Cancellation" };

export default function Page() {
  return (
    <PolicyPage
      title="Refund & Cancellation"
      intro="Every event is different, so the payment, cancellation and refund terms for yours are written into your proposal or agreement."
      sections={[
        {
          heading: "Before you pay",
          body: [
            "Please read the advance amount, payment schedule, and cancellation and postponement terms in your agreement, and ask us about anything that is unclear.",
          ],
        },
        {
          heading: "How to cancel or postpone",
          body: [
            "Send your request in writing by email, with your name and event date. We will confirm receipt and explain what applies under your agreement.",
          ],
        },
        {
          heading: "Venue and vendor charges",
          body: [
            "Venues, hotels and other vendors have their own cancellation rules. Amounts paid or committed to them are refundable only as far as their terms allow.",
          ],
        },
      ]}
    />
  );
}
