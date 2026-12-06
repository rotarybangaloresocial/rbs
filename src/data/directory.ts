export type MemberCategory = "Executive" | "Director";

export interface DirectoryMember {
  id: string;
  name: string;
  roles: string[];
  category: MemberCategory;
  avenue: string;
  photo?: string;
  initials: string;
  bio: string;
}

export const DIRECTORY_MEMBERS: DirectoryMember[] = [
  {
    id: "arini-ghosh",
    name: "Arini Ghosh",
    roles: ["President"],
    category: "Executive",
    avenue: "Club Leadership",
    photo: "/images/team/Arini.png",
    initials: "AG",
    bio: "Leading Rotary Bangalore Social with a focus on international twin-club partnerships, healthcare impact, and vibrant member fellowship.",
  },
  {
    id: "naren-narayana",
    name: "Naren Narayana",
    roles: ["Vice President", "Director – Youth Services"],
    category: "Executive",
    avenue: "Leadership & Youth Service",
    initials: "NN",
    bio: "Supporting club governance while championing youth empowerment, student outreach, and next-generation Rotary leadership.",
  },
  {
    id: "raghu-bannur",
    name: "Raghu Bannur",
    roles: ["Secretary"],
    category: "Executive",
    avenue: "Club Administration",
    photo: "/images/team/Raghu.jpg",
    initials: "RB",
    bio: "Coordinating club operations, district reporting, and seamless communication across R.I. District 3191.",
  },
  {
    id: "chinmay-ananda",
    name: "Chinmay Ananda",
    roles: ["Treasurer"],
    category: "Executive",
    avenue: "Finance & Governance",
    photo: "/images/team/Chinmay.png",
    initials: "CA",
    bio: "Managing club finances, project budgeting, and transparent stewardship of charitable funds.",
  },
  {
    id: "shefali-sabharanjak",
    name: "Dr. Shefali Sabharanjak",
    roles: ["Joint Treasurer"],
    category: "Executive",
    avenue: "Finance & Governance",
    photo: "/images/team/Shefali.png",
    initials: "SS",
    bio: "Supporting financial oversight, fundraising reconciliation, and service grant accounting.",
  },
  {
    id: "archana-jain",
    name: "Archana Jain",
    roles: ["Immediate Past President"],
    category: "Executive",
    avenue: "Advisory & Continuity",
    photo: "/images/team/ArchanaJ.png",
    initials: "AJ",
    bio: "Guiding leadership continuity and mentoring ongoing club initiatives from prior Rotary terms.",
  },
  {
    id: "neeraja-nataraja",
    name: "Neeraja Nataraja",
    roles: ["Sergeant-at-Arms"],
    category: "Executive",
    avenue: "Protocol & Fellowship",
    photo: "/images/team/Neeraja.png",
    initials: "NN",
    bio: "Upholding Rotary meeting protocol, welcoming guests, and fostering an inclusive club atmosphere.",
  },
  {
    id: "asitha-devangi",
    name: "Asitha Devangi",
    roles: ["Director – Membership"],
    category: "Director",
    avenue: "Membership Growth",
    photo: "/images/team/Asitha.png",
    initials: "AD",
    bio: "Welcoming purpose-driven professionals in Bengaluru and nurturing member engagement and retention.",
  },
  {
    id: "prasad-narasimha",
    name: "Prasad Narasimha",
    roles: ["Director – Club Services"],
    category: "Director",
    avenue: "Club Service",
    photo: "/images/team/Prasad.png",
    initials: "PN",
    bio: "Curating fellowship gatherings, speaker sessions, and memorable club celebrations.",
  },
  {
    id: "archana-magadi",
    name: "Dr. Archana Magadi",
    roles: ["Director – Community Services"],
    category: "Director",
    avenue: "Community Service",
    photo: "/images/team/ArchanaM.png",
    initials: "AM",
    bio: "Designing and delivering grassroots community health, education, and social welfare initiatives.",
  },
  {
    id: "sathish-raman",
    name: "Sathish Raman",
    roles: ["Director – International Services"],
    category: "Director",
    avenue: "International Service",
    photo: "/images/team/Sathish.png",
    initials: "SR",
    bio: "Building global goodwill through Twin Club Agreements, Intercountry Committees, and joint cross-border fundraisers.",
  },
  {
    id: "shyam-suraj",
    name: "Dr. Shyam Suraj",
    roles: ["Director – Fundraising & Events"],
    category: "Director",
    avenue: "Fundraising & Events",
    photo: "/images/team/Shyam.png",
    initials: "SS",
    bio: "Spearheading signature fundraising events that unite wellness, culture, and charitable giving.",
  },
];
