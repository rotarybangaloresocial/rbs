import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and highlights from fellowship evenings, installation ceremonies, district meets, and service projects at Rotary Bangalore Social.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Gallery"
        title="Moments from the club."
        subtitle="Fellowship evenings, service projects, and everything in between — click any photo to view it larger."
      />
      <GalleryClient />
    </>
  );
}
