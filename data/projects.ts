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
    tagline: "Calm, green, and made to be photographed.",
    category: "Visual Identity",
    year: "2025",
    description:
      "A matcha brand with roots. Clean, editorial, and built for a feed that moves slowly on purpose.",
    overview:
      "Colombian Green is a matcha concept rooted in origin and ritual. The visual identity leans into muted greens, clean lines, and the kind of photography that makes you want to slow down. Packaging that sits beautifully on a counter. Content that earns saves, not just likes. Built for the consumer who drinks matcha because it means something — not just because it's in their routine.",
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
    coverImage: "/images/campaigns/Late Night Brine/09EB8C2A-C06F-45E9-9BCC-79763BA8AF6E.png",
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
  {
    slug: "burn-book",
    title: "Burn Book",
    tagline: "The brand that showed up with receipts.",
    category: "Brand Concept",
    year: "2025",
    description:
      "A culture-coded brand concept built for the unapologetically opinionated. Full identity, merch, and pop-up world for a brand with something to say.",
    overview:
      "Burn Book starts with a cultural shorthand everyone already understands and builds a full brand world around it. The concept spans every touchpoint — identity, merchandise, product shots, PR packages, pop-up presence, and the people who wear it. Built to feel like a brand that arrived fully formed. Every execution designed to be screenshot-worthy before anyone explains what it is.",
    coverColor: "#1A0A0B",
    coverImage: "/images/campaigns/Burn Book/89BC3D5B-1FEA-42DD-86FD-81EE9BA7E5E0.png",
    images: [
      "/images/campaigns/Burn Book/Ad .png",
      "/images/campaigns/Burn Book/Cover image 1 .png",
      "/images/campaigns/Burn Book/Merch Shot.png",
      "/images/campaigns/Burn Book/Nay Tshirt .png",
      "/images/campaigns/Burn Book/PR Package .png",
      "/images/campaigns/Burn Book/People w product .png",
      "/images/campaigns/Burn Book/Pop Up.png",
      "/images/campaigns/Burn Book/Product Shot.png",
      "/images/campaigns/Burn Book/The Universe.jpg",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Brand Concept", "Identity", "Merch", "Pop-Up"],
  },
  {
    slug: "firecracker",
    title: "Firecracker",
    tagline: "Built to blow up.",
    category: "Brand Concept",
    year: "2025",
    description:
      "A bold, confrontational brand concept with a full product suite. Identity and campaign for something that refuses to be ignored.",
    overview:
      "Firecracker is built around the energy of something about to go off. The concept covers the full arc — product shots, hero imagery, UGC moments, merch, PR packages, and the kind of pop-up that earns lines. Every element designed to feel urgent. The kind of brand that creates the feeling of missing out before the product even launches.",
    coverColor: "#C93010",
    coverImage: "/images/campaigns/Firecracker/Hero Shot.png",
    images: [
      "/images/campaigns/Firecracker/Ad.png",
      "/images/campaigns/Firecracker/Hero in Action .png",
      "/images/campaigns/Firecracker/Merch Shot .png",
      "/images/campaigns/Firecracker/PR Package.png",
      "/images/campaigns/Firecracker/People w Product.png",
      "/images/campaigns/Firecracker/Person w Product.png",
      "/images/campaigns/Firecracker/Pop Up.png",
      "/images/campaigns/Firecracker/Product Shot.png",
      "/images/campaigns/Firecracker/Trio .png",
      "/images/campaigns/Firecracker/UGC.png",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Brand Concept", "Identity", "Merch", "Campaign"],
  },
  {
    slug: "ovo",
    title: "Ovo",
    tagline: "The original superfood, finally branded like one.",
    category: "Brand Concept",
    year: "2025",
    description:
      "A premium egg brand built for a market that forgot eggs were interesting. Clean identity for the kitchen's most essential ingredient.",
    overview:
      "Ovo takes the most overlooked item in a grocery store and gives it the identity system it deserved. A premium egg brand built around origin, ritual, and the quiet confidence of something truly essential. Clean packaging, editorial photography, and marketing that educates without lecturing. For the consumer who wants to understand what they're eating — and doesn't need it explained twice.",
    coverColor: "#1C1A18",
    coverImage: "/images/campaigns/Ovo/Hero.png",
    images: [
      "/images/campaigns/Ovo/Ad.png",
      "/images/campaigns/Ovo/Educational ad.png",
      "/images/campaigns/Ovo/Human egg.png",
      "/images/campaigns/Ovo/Insta.png",
      "/images/campaigns/Ovo/Me.png",
      "/images/campaigns/Ovo/Pop up.png",
      "/images/campaigns/Ovo/Product assortment.png",
      "/images/campaigns/Ovo/Product packaging .png",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Brand Concept", "Packaging", "Identity", "Food & Beverage"],
  },
  {
    slug: "petalie",
    title: "Petalie",
    tagline: "Beauty with roots.",
    category: "Visual Identity",
    year: "2026",
    description:
      "A floral beauty brand built around the ritual of care. Soft, intentional packaging and content for the brand that earns a permanent spot on the shelf.",
    overview:
      "Petalie is a beauty brand rooted in the language of flowers — not as decoration, but as intention. The visual system is soft but specific: blush tones, tactile packaging, and photography that earns saves. UGC-ready from day one. Product shots designed for a shelf and a grid simultaneously. A brand reel that shows the ritual, not just the result. Built for the consumer who turns a skincare routine into a moment.",
    coverColor: "#8B4060",
    coverImage: "/images/campaigns/Petalie/Hero Product Shot UGC.png",
    video: "/images/campaigns/Petalie/Edits_BLUSH_20260520_183400.mp4",
    images: [
      "/images/campaigns/Petalie/Analysis reel cover.png",
      "/images/campaigns/Petalie/Guide.png",
      "/images/campaigns/Petalie/In Action Hero Shot.png",
      "/images/campaigns/Petalie/In Use .png",
      "/images/campaigns/Petalie/PR Package .png",
      "/images/campaigns/Petalie/Pop Up .png",
      "/images/campaigns/Petalie/UGC.png",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Visual Identity", "Beauty", "Packaging", "UGC"],
  },
  {
    slug: "fry-heaven",
    title: "Fry Heaven",
    tagline: "There's a reason it's called heaven.",
    category: "Visual Identity",
    year: "2025",
    description:
      "A fast-food brand concept that takes the thing everyone loves and makes it a religion. Identity and campaign for fries, done seriously.",
    overview:
      "Fry Heaven takes a simple premise — everyone loves fries — and builds a brand world around it that earns obsession. The visual identity leans into warmth, appetite, and the kind of unapologetic indulgence that a generation raised on comfort food actually wants. Golden, bold, and built for a feed that moves fast. Every asset designed to make you want fries before you've finished reading.",
    coverColor: "#C47800",
    coverImage: "/images/campaigns/Fry Heaven/2762E2E7-E26E-4DFC-BFEB-9A85CFDE2755.png",
    images: [
      "/images/campaigns/Fry Heaven/47F92084-35D3-4B37-87C1-C9CE08AA67E2.png",
      "/images/campaigns/Fry Heaven/4EB950B0-BBCD-4318-859E-96505FE8F02C.png",
      "/images/campaigns/Fry Heaven/675BE575-2CA5-414A-97A3-415BF04499B5.png",
      "/images/campaigns/Fry Heaven/78187FA4-3622-444A-9545-50C7B8D8A458.png",
      "/images/campaigns/Fry Heaven/A1591F1E-92BB-4279-8CC4-1B178A880090.png",
      "/images/campaigns/Fry Heaven/CFD31724-4E0E-4239-B1DC-6D4E3FB323ED.png",
      "/images/campaigns/Fry Heaven/EDD1F1F2-E37A-42A6-887F-A8371B259BED.png",
      "/images/campaigns/Fry Heaven/F25B4A38-EB5D-4F9F-9B91-25C6E26E0ECE.png",
      "/images/campaigns/Fry Heaven/F64DE98B-CF8E-4AC7-B3EB-E73E81B5E13E.png",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Visual Identity", "Food & Beverage", "Packaging", "Campaign"],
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
  prev: Project | null
  next: Project | null
} {
  const index = projects.findIndex((p) => p.slug === slug)
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  }
}
