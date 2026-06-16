export interface Project {
  slug: string
  title: string
  tagline: string
  category: string
  year: string
  description: string
  overview: string
  coverColor: string
  coverImage?: string
  images: string[]
  video?: string
  instagramUrl?: string
  tags: string[]
}

export const projects: Project[] = [
  // ── Image-complete projects first (featured on homepage + projects page) ──

  {
    slug: "colombian-green",
    title: "Colombian Green",
    tagline: "A taste of Colombia. Passionfruit for taste. Lime for the forest and vibes.",
    category: "Visual Identity",
    year: "2025",
    description:
      "A sparkling water brand blending lime and passionfruit with a little taste of heritage.",
    overview:
      "Colombian Green is a sparkling water concept that blends lime and passionfruit into something new — a drink with clear positioning and a taste of Colombia built in. The visual identity draws from light and dark green: lime, passionfruit, jungle, jaguar. Packaging uses glass served in the Colombian Green cafe, designed to be sustainable and to show the passionfruit and lime blend in real life. This is how you build a brand from a simple tradition and turn it into a trendy topic.",
    coverColor: "#2D5016",
    coverImage: "/images/campaigns/Colombian Green/0002D09D-BDA2-4937-8EAD-FC2ED32120EA.png",
    images: [
      "/images/campaigns/Colombian Green/23370185-ED36-4703-B4C2-C1C538D3E13A.png",
      "/images/campaigns/Colombian Green/C64DEA6E-C416-45E6-ABF1-4859F4269629.png",
      "/images/campaigns/Colombian Green/CA5D493A-7030-4915-A060-18625DF16401.png",
      "/images/campaigns/Colombian Green/D2266020-44E4-4948-AC87-893F8565E5CB.png",
      "/images/campaigns/Colombian Green/DB17D79E-FA5C-4A05-B9B8-48545B7663FC.png",
      "/images/campaigns/Colombian Green/E61B043F-80B2-430F-85EF-DDC32CAFADDC.png",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Visual Identity", "Packaging", "Content", "Beverage"],
  },
  {
    slug: "late-night-brine",
    title: "Late Night Brine",
    tagline: "Built for the 2am craving.",
    category: "Visual Identity",
    year: "2025",
    description:
      "A pickle brand positioned as after-hours indulgence. Deep green and warm yellow. Moody, nostalgic, culture-coded.",
    overview:
      "The brief was simple: take a product nobody talks about and make it a cultural object. Late Night Brine owns the late-night craving and hangover market with a visual identity that's pure mood — dark, tactile, and nostalgic. Brine shots, stacked jars, packaging you want to post before you eat. Branding that transforms a basic product into culture-coded craving.",
    coverColor: "#1A3D2B",
    coverImage: "/images/campaigns/Late Night Brine/EC5E2FD2-3E67-4EDF-9C30-F180A5BFB4C5.png",
    images: [
      "/images/campaigns/Late Night Brine/615E8F09-FF8B-405C-94A4-B412B5C3A22B.png",
      "/images/campaigns/Late Night Brine/8AD0705E-DF4E-4798-883E-D35D4C42974E.png",
      "/images/campaigns/Late Night Brine/8F8ACE68-6903-4889-9ED5-4B5F8A398D3D.png",
      "/images/campaigns/Late Night Brine/EA46C95B-D764-43D3-8BC6-141F607ECB9E.png",
      "/images/campaigns/Late Night Brine/EC5E2FD2-3E67-4EDF-9C30-F180A5BFB4C5.png",
      "/images/campaigns/Late Night Brine/F32DDD21-639B-4125-A6B5-69FACA6AB607.png",
      "/images/campaigns/Late Night Brine/F5385525-ECCE-42E8-A567-0BC367AADBF5.png",
      "/images/campaigns/Late Night Brine/FE7ED1D7-CD84-4155-8672-AE09A2AA94E0.png",
    ],
    instagramUrl: "https://www.instagram.com/p/DXpmnw4lClg/",
    tags: ["Visual Identity", "Food & Beverage", "Culture", "Packaging"],
  },
  // ── Concept projects (cover images coming) ──

  {
    slug: "kool-cherry",
    title: "Kool Cherry",
    tagline: "Unapologetically sweet.",
    category: "Visual Identity",
    year: "2025",
    description:
      "A bold, Y2K-coded cherry drink identity. Bright, oversaturated, and built to stop a scroll.",
    overview:
      "Kool Cherry is a client project built around the nostalgia of the cherry drink — reimagined for a Gen Z audience that grew up on bold color and doesn't apologize for it. The visual system is maximalist on purpose. Cherry red, high contrast, and packaging that pops on a shelf and on a grid. Every touchpoint designed to be screenshot-worthy before the product even ships.",
    coverColor: "#C41E3A",
    coverImage: undefined,
    images: [],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Visual Identity", "Beverage", "Packaging", "Client"],
  },
  {
    slug: "joyride",
    title: "Joyride",
    tagline: "Take the long way.",
    category: "Campaign Concept",
    year: "2025",
    description:
      "A lifestyle brand built around the ritual of movement. Identity and campaign for the brand that believes the journey is the point.",
    overview:
      "Joyride is about the act of going — not the destination. Built for a brand that lives between outdoor lifestyle and urban culture. The campaign leans into spontaneity, movement, and the feeling of being in motion without a plan. Social-first storytelling engineered to earn shares, not just likes. A world where the detour is always the right call.",
    coverColor: "#E8641A",
    coverImage: undefined,
    images: [],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Campaign", "Lifestyle", "Social-First", "Identity"],
  },
  {
    slug: "found-it",
    title: "Found It",
    tagline: "Everything lost. Made findable.",
    category: "Brand Concept",
    year: "2025",
    description:
      "A discovery-first brand built around the thrill of the find. Identity, packaging, and social presence for things you didn't know you were looking for.",
    overview:
      "Found It is built on a single idea: the best things in life are stumbled upon. The brand world lives at the intersection of treasure hunting, thrift culture, and the dopamine hit of discovery. Visual identity built for secondhand commerce and the culture around it — unexpected finds made instantly recognizable. Every touchpoint is designed to feel like the moment right before something great turns up.",
    coverColor: "#1C1C2E",
    coverImage: undefined,
    images: [],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Brand Concept", "Identity", "Discovery", "Social-First"],
  },
  {
    slug: "pigeon-club",
    title: "Pigeon Club",
    tagline: "For the regulars.",
    category: "Visual Identity",
    year: "2025",
    description:
      "A restaurant and bar identity built on neighborhood familiarity. Classic, specific, and made for the people who keep coming back.",
    overview:
      "Pigeon Club is a neighborhood restaurant concept built to feel like it's been there forever. The brand identity borrows from old-school membership clubs, corner bars, and the kind of place that has regulars. Logo, menu design, environmental graphics, and a social presence that feels local — because it is. Every touchpoint built to age well.",
    coverColor: "#2C3E50",
    coverImage: undefined,
    images: [],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Visual Identity", "Restaurant", "Identity", "Packaging"],
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getAdjacentProjects(slug: string): {
  prev: Project
  next: Project
} {
  const index = projects.findIndex((p) => p.slug === slug)
  const total = projects.length
  return {
    prev: projects[(index - 1 + total) % total],
    next: projects[(index + 1) % total],
  }
}
