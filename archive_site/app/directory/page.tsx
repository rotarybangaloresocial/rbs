import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { DirectoryClient } from "@/components/DirectoryClient";

export const metadata: Metadata = {
  title: "Directory",
  description:
    "Leadership and member directory for Rotary Bangalore Social (R.I. District 3191, Club ID 90902).",
};

export default function DirectoryPage() {
  return (
    <>
      <PageHeader
        kicker="Club Directory"
        title="Leadership & Member Roster"
        subtitle="Connect with the board officers and directors guiding Rotary Bangalore Social across Service Avenues in Bengaluru."
      />
      <DirectoryClient />
    </>
  );
}
