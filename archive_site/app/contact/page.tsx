import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Rotary Bangalore Social regarding membership, project partnerships, or visiting a club meeting.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact Us"
        title="Let's talk."
        subtitle="Curious about membership, want to partner on a project, or just have a question — send us a note and we'll get back to you."
      />
      <ContactFormClient />
    </>
  );
}
