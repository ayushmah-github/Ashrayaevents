import type { Metadata } from "next";
import PolicyPage from "@/components/layout/PolicyPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="This page explains what information Ashraya Events receives through this website and how it is used."
      sections={[
        {
          heading: "What we receive",
          body: [
            "The details you choose to give us in the enquiry form, the estimate tool or the chat, such as your name, email address, phone number, event type, event date, guest count and message.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "To reply to you, prepare estimates and proposals, and plan your event. We do not sell your personal information.",
          ],
        },
        {
          heading: "Services that help us run the website",
          body: [
            "We use outside providers to host the website, deliver enquiry forms, and power the chat, estimates and enquiry summaries with AI. Information you enter may be processed by them for those purposes.",
            "Pages with embedded Google Maps or YouTube videos load content from Google, which may set cookies under its own policy.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            "You can ask us to show, correct or delete the personal information you have sent us.",
          ],
        },
      ]}
    />
  );
}
