export type GalleryCategory = "Fellowship" | "Service" | "Ceremonies";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "photo-1",
    src: "/images/gallery/photo-1.jpg",
    alt: "Rotary Bangalore Social fellowship evening",
    caption: "Fellowship evening",
    category: "Fellowship",
  },
  {
    id: "photo-9",
    src: "/images/gallery/photo-9.jpg",
    alt: "Rotary Bangalore Social members at a fellowship evening",
    caption: "Fellowship evening",
    category: "Fellowship",
  },
  {
    id: "photo-3",
    src: "/images/gallery/photo-3.jpg",
    alt: "Rotary Bangalore Social installation ceremony",
    caption: "Installation ceremony",
    category: "Ceremonies",
  },
  {
    id: "photo-4",
    src: "/images/gallery/photo-4.jpg",
    alt: "R.I. District 3191 meet participation",
    caption: "District meet",
    category: "Ceremonies",
  },
  {
    id: "photo-5",
    src: "/images/gallery/photo-5.jpg",
    alt: "Rotary Bangalore Social members engaged in service planning",
    caption: "Members at work",
    category: "Service",
  },
  {
    id: "photo-6",
    src: "/images/gallery/photo-6.jpg",
    alt: "Rotary Bangalore Social fellowship dinner",
    caption: "Fellowship dinner",
    category: "Fellowship",
  },
  {
    id: "photo-7",
    src: "/images/gallery/photo-7.jpg",
    alt: "Rotary Bangalore Social community service project",
    caption: "Service project",
    category: "Service",
  },
  {
    id: "photo-8",
    src: "/images/gallery/photo-8.jpg",
    alt: "Rotary Bangalore Social club celebration",
    caption: "Club celebration",
    category: "Ceremonies",
  },
  {
    id: "event-1",
    src: "/images/slider/event1.jpg",
    alt: "Installation — a new Rotary year begins",
    caption: "Installation — a new Rotary year begins",
    category: "Ceremonies",
  },
  {
    id: "event-3",
    src: "/images/slider/event3.jpg",
    alt: "Rotary Bangalore Social members visiting ISKCON Bengaluru",
    caption: "In fellowship at ISKCON Bengaluru",
    category: "Fellowship",
  },
  {
    id: "event-4",
    src: "/images/slider/event4.jpg",
    alt: "Rotary Bangalore Social community gathering at ISKCON",
    caption: "A day of spirit and community at ISKCON",
    category: "Fellowship",
  },
  {
    id: "event-5",
    src: "/images/slider/event5.jpg",
    alt: "Signing Twin Club Agreement",
    caption: "Signing our Twin Club Agreement",
    category: "Service",
  },
];
