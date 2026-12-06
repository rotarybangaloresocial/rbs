import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore community service, healthcare, youth empowerment, and international twin-club initiatives by Rotary Bangalore Social.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="Service Above Self"
        title="Projects & Initiatives"
        subtitle="From supporting paediatric heart surgeries to international wellness fundraisers and youth leadership, explore how Rotary Bangalore Social turns fellowship into impact."
      />
      <ProjectsClient />
    </>
  );
}
