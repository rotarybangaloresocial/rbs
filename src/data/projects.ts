export type AreaOfFocus =
  | "Disease Prevention & Treatment"
  | "Peacebuilding & Conflict Prevention"
  | "Basic Education & Literacy"
  | "Community Economic Development";

export interface ClubProject {
  id: string;
  title: string;
  areaOfFocus: AreaOfFocus;
  avenue: string;
  status: "Ongoing" | "Completed" | "Signature Initiative";
  summary: string;
  impact: string;
  partner?: string;
  image: string;
}

export const CLUB_PROJECTS: ClubProject[] = [
  {
    id: "paediatric-heart-surgeries",
    title: "Paediatric Heart Surgeries Support",
    areaOfFocus: "Disease Prevention & Treatment",
    avenue: "Community & District Service",
    status: "Signature Initiative",
    summary:
      "Fundraising and direct financial contributions supporting life-saving heart surgeries for children from underserved families, including participation in District 3191 collaborative medical campaigns.",
    impact: "Life-saving cardiac care for children in need",
    partner: "R.I. District 3191 Medical Initiatives",
    image: "/images/gallery/photo-7.jpg",
  },
  {
    id: "sound-healing-for-a-cause",
    title: "Sound Healing for a Cause",
    areaOfFocus: "Disease Prevention & Treatment",
    avenue: "International & Fundraising Service",
    status: "Completed",
    summary:
      "A signature wellness-oriented fundraiser featuring Tibetan singing bowl therapy sessions, bringing members and supporters together to raise resources for medical and cardiac health interventions.",
    impact: "Cross-border medical fundraising & holistic wellness fellowship",
    partner: "Rotary Club Rome International",
    image: "/images/gallery/photo-5.jpg",
  },
  {
    id: "twin-club-collaboration",
    title: "Twin Club Agreement & Global Partnerships",
    areaOfFocus: "Peacebuilding & Conflict Prevention",
    avenue: "International Service",
    status: "Ongoing",
    summary:
      "Formalizing cross-border Rotary friendships through Twin Club Agreements and Intercountry Committee (ICC) collaboration to align cultural fellowship with shared humanitarian goals.",
    impact: "Active international Rotary exchange & joint projects",
    partner: "International Partner Clubs",
    image: "/images/slider/event5.jpg",
  },
  {
    id: "youth-debate-outreach",
    title: "Youth Empowerment & Debate Competitions",
    areaOfFocus: "Basic Education & Literacy",
    avenue: "Youth Service",
    status: "Completed",
    summary:
      "Organizing structured inter-school debate competitions and student leadership forums that build critical thinking, public speaking, and civic responsibility among youth.",
    impact: "Engaging students across Bengaluru schools",
    partner: "Partner Schools & Interact / Youth Networks",
    image: "/images/gallery/photo-4.jpg",
  },
  {
    id: "peace-through-music",
    title: "Peace Through Music",
    areaOfFocus: "Peacebuilding & Conflict Prevention",
    avenue: "Club & International Service",
    status: "Completed",
    summary:
      "Collaborative cultural and musical events celebrating harmony, diversity, and Rotary's commitment to goodwill and understanding across communities.",
    impact: "Community-wide cultural unity & Rotary fellowship",
    image: "/images/gallery/photo-6.jpg",
  },
  {
    id: "iskcon-community-fellowship",
    title: "Community & Spiritual Fellowship Outreach",
    areaOfFocus: "Community Economic Development",
    avenue: "Club & Community Service",
    status: "Ongoing",
    summary:
      "Organizing purposeful community visits and fellowship gatherings—such as our club visits to ISKCON Bengaluru—to strengthen member bonds and support local community initiatives.",
    impact: "Stronger club fellowship & volunteer mobilization",
    partner: "ISKCON Bengaluru Fellowship Visit",
    image: "/images/slider/event3.jpg",
  },
];
