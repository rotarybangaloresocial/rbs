export const CLUB_INFO = {
  name: "Rotary Bangalore Social",
  shortName: "RBS",
  district: "R.I. District 3191",
  districtFull: "Rotary International, District 3191",
  clubId: "90902",
  charterDate: "April 21, 2020",
  location: "Bengaluru, Karnataka",
  motto: "Service Above Self",
  email: "ghosh.arini@gmail.com",
  phone: "+91 98100 82221",
  phoneHref: "tel:+919810082221",
  tagline:
    "A young, spirited Rotary club rooted in the heart of Bengaluru — where purposeful service meets real fellowship.",
  logoPath: "/images/rbs-logo.png",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Directory", href: "/directory/" },
    { label: "Projects", href: "/projects/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Contact", href: "/contact/" },
  ],
  heroSlides: [
    {
      id: "installation",
      tag: "Installation",
      title: "Installation — a new Rotary year begins",
      subtitle:
        "Celebrating leadership transition and renewed commitment to Service Above Self in R.I. District 3191.",
      image: "/images/slider/event1.jpg",
      alt: "Rotary Bangalore Social installation ceremony",
    },
    {
      id: "iskcon-visit",
      tag: "Fellowship",
      title: "In fellowship at ISKCON Bengaluru",
      subtitle:
        "Strengthening bonds across members and families through shared community experiences.",
      image: "/images/slider/event3.jpg",
      alt: "Rotary Bangalore Social members visiting ISKCON Bengaluru",
    },
    {
      id: "iskcon-community",
      tag: "Community",
      title: "A day of spirit and community at ISKCON",
      subtitle:
        "Blending warmth, mindfulness, and meaningful fellowship across Bengaluru.",
      image: "/images/slider/event4.jpg",
      alt: "Rotary Bangalore Social fellowship event at ISKCON",
    },
    {
      id: "twin-club",
      tag: "International Service",
      title: "Signing our Twin Club Agreement",
      subtitle:
        "Expanding cross-border humanitarian collaboration with international Rotary partners.",
      image: "/images/slider/event5.jpg",
      alt: "Rotary Bangalore Social Twin Club Agreement signing",
    },
  ],
  avenuesOfService: [
    {
      title: "Community Service",
      description:
        "Improving lives locally through pediatric healthcare funding, community drives, and targeted outreach in Bengaluru.",
    },
    {
      title: "International Service",
      description:
        "Collaborating with Twin Clubs abroad—including Rotary Club Rome International—to amplify humanitarian impact.",
    },
    {
      title: "Club Service",
      description:
        "Building genuine camaraderie through engaging meetings, installation ceremonies, and wellness-centered fellowship.",
    },
    {
      title: "Youth Service",
      description:
        "Empowering students and young leaders through debate competitions, mentorship, and civic engagement.",
    },
  ],
} as const;
