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
  /** Optional small badge rendered on the card, e.g. "NEW". Set on at most one project at a time. */
  badge?: string
}

export const projects: Project[] = [
  // ── Image-complete projects first (featured on homepage + projects page) ──

  {
    slug: "pigeon-club",
    title: "Pigeon Club",
    tagline: "For the regulars.",
    category: "Visual Identity",
    year: "2026",
    description:
      "A NYC cocktail bar that turned the city's least glamorous bird into local celebrity status. Est. 2024.",
    overview:
      "Pigeon Club is a NYC cocktail bar built on a joke that became a brand: nobody notices a pigeon, so make it the mascot. The identity runs a bold wordmark and pigeon logo across storefront signage, coasters, cocktail glassware, and merch — while the cocktail menu (Pigeon Fuel, City Cutter, Seen Around, Feed The Flock) keeps the same irreverent tone. Every touchpoint is built to feel like a neighborhood spot that's already a fixture, made for the people who keep coming back.",
    coverColor: "#2C3E50",
    coverImage: "/images/campaigns/Pigeon Club/7A5759B3-C871-4127-9D71-75850190FF94.png",
    images: [
      "/images/campaigns/Pigeon Club/3794B17B-1421-46C6-89E9-8E933CB2D518.png",
      "/images/campaigns/Pigeon Club/394376B8-4971-4A2F-ACE6-71B3E5FA86B0.png",
      "/images/campaigns/Pigeon Club/6341B128-F9C5-4646-A173-B5BE56B8B5B6.png",
      "/images/campaigns/Pigeon Club/8578A3A4-968A-441F-B591-B32ADFBAC896.png",
      "/images/campaigns/Pigeon Club/A62CC1FA-FCED-40EE-AB07-B7FE0DB40FB5.png",
      "/images/campaigns/Pigeon Club/A775DE7F-EFE1-43C9-869D-42DA3F856D65.png",
      "/images/campaigns/Pigeon Club/A8F359B8-A479-4627-AE6D-F23E00B0920E.png",
      "/images/campaigns/Pigeon Club/AFC32471-041D-4CDA-8BE2-CB6CBFC74D94.png",
      "/images/campaigns/Pigeon Club/B9439E62-6DE4-40F9-B4CC-2BD98AF678FD.png",
      "/images/campaigns/Pigeon Club/D89A7256-02E4-436D-AFBA-868B4F479140.png",
      "/images/campaigns/Pigeon Club/E5CFC46B-4728-4B22-BFA8-84F4C25642C7.png",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Visual Identity", "Hospitality", "Merch", "Content"],
    badge: "NEW",
  },
  {
    slug: "colombian-green",
    title: "Colombian Green",
    tagline: "A taste of Colombia. Passionfruit for taste. Lime for the forest and vibes.",
    category: "Visual Identity",
    year: "2026",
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
    year: "2026",
    description:
      "A pickle brand positioned as after-hours indulgence. Deep green and warm yellow. Moody, nostalgic, culture-coded.",
    overview:
      "The brief was simple: take a product nobody talks about and make it a cultural object. Late Night Brine owns the late-night craving and hangover market with a visual identity that's pure mood — dark, tactile, and nostalgic. Brine shots, stacked jars, packaging you want to post before you eat. Branding that transforms a basic product into culture-coded craving.",
    coverColor: "#1A3D2B",
    coverImage: "/images/campaigns/Late Night Brine/EC5E2FD2-3E67-4EDF-9C30-F180A5BFB4C5.png",
    images: [
      "/images/campaigns/Late Night Brine/09EB8C2A-C06F-45E9-9BCC-79763BA8AF6E.png",
      "/images/campaigns/Late Night Brine/615E8F09-FF8B-405C-94A4-B412B5C3A22B.png",
      "/images/campaigns/Late Night Brine/8AD0705E-DF4E-4798-883E-D35D4C42974E.png",
      "/images/campaigns/Late Night Brine/8F8ACE68-6903-4889-9ED5-4B5F8A398D3D.png",
      "/images/campaigns/Late Night Brine/EA46C95B-D764-43D3-8BC6-141F607ECB9E.png",
      "/images/campaigns/Late Night Brine/F32DDD21-639B-4125-A6B5-69FACA6AB607.png",
      "/images/campaigns/Late Night Brine/F5385525-ECCE-42E8-A567-0BC367AADBF5.png",
      "/images/campaigns/Late Night Brine/FE7ED1D7-CD84-4155-8672-AE09A2AA94E0.png",
      "/images/campaigns/Late Night Brine/IMG_0761.PNG",
    ],
    instagramUrl: "https://www.instagram.com/p/DXpmnw4lClg/",
    tags: ["Visual Identity", "Food & Beverage", "Culture", "Packaging"],
  },
  {
    slug: "joyride",
    title: "Joyride",
    tagline: "Eat like nobody's watching.",
    category: "Visual Identity",
    year: "2026",
    description:
      "A vintage Americana ice cream brand built on nostalgia — sundae counters, sticky fingers, and joy since way back.",
    overview:
      "Joyride is an ice cream brand that leans all the way into nostalgia — retro comic-strip illustration, a kid losing it over a melting cone, and copy that reads like a diner sign from decades ago. The identity carries across pint packaging, the ice cream truck, and a rotating flavor board (Birthday Cake, Cookies & Cream, Blue Moon, Strawberry, Mint Chip, and more). Everything is built around one idea: life's better with ice cream, and it's been that way since way back.",
    coverColor: "#1B3A5C",
    coverImage: "/images/campaigns/Joyride/84DD88F0-7F5D-4583-81C5-D69A9CC61B74.png",
    images: [
      "/images/campaigns/Joyride/0B926934-FE16-4A62-8AE9-AE213A4ABAFF.png",
      "/images/campaigns/Joyride/0F973252-6121-4A3D-AB1A-FDD889FC3ABB.png",
      "/images/campaigns/Joyride/16C5DE32-5A65-4D6B-8113-B7516181C59A.jpeg",
      "/images/campaigns/Joyride/55D2225F-C223-46E0-AFD9-9547ED435611.png",
      "/images/campaigns/Joyride/8DD0B4B6-7A4B-4B05-B261-F457F1EA7525.png",
      "/images/campaigns/Joyride/B6DEE3D3-97F1-4ADC-A06A-09EB9AD6FEE0.jpeg",
      "/images/campaigns/Joyride/B86DAB1D-3FA7-4AFD-9CBC-04E9F8BDECBC.png",
      "/images/campaigns/Joyride/C0C8C83E-CA20-43D3-9097-29E681C76AB2.png",
      "/images/campaigns/Joyride/CEAA5134-1D3E-452B-AE06-095E32D53473.png",
      "/images/campaigns/Joyride/DE762B2A-E139-4C0A-9167-5F0924F10C39.jpeg",
      "/images/campaigns/Joyride/E9A189A7-D032-473E-B19C-1C90C7226BC9.png",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Visual Identity", "Packaging", "Food & Beverage", "Illustration"],
  },
  {
    slug: "found-it",
    title: "Found It",
    tagline: "Never bought. Always appears.",
    category: "Packaging",
    year: "2026",
    description:
      "A nostalgic hard candy brand built around the candy you never buy yourself — it just appears. Made with memories.",
    overview:
      "Found It is a hard candy brand built on a very specific kind of nostalgia: the candy that lived in a grandmother's purse, a random drawer, a bowl on someone's desk — never bought, always just there when you needed it. The identity leans bubbly and maximalist, with a bold red wordmark, a wrapped-candy mascot mark, and packaging designed to be as huggable as it is shareable. Every touchpoint — box, wrapper, sticker sheet — carries the same line: made with memories, original flavor, grandma approved.",
    coverColor: "#F2A6A0",
    coverImage: "/images/campaigns/Found It/11CD6408-4082-4183-8D0E-DD8C40650B9E.png",
    images: [
      "/images/campaigns/Found It/17D1AC12-A27F-42FC-8127-236E26F9DDD1.png",
      "/images/campaigns/Found It/252FA812-E024-4D5C-981F-2EB6BC4F8ACB.png",
      "/images/campaigns/Found It/2A7D2942-041B-4E76-A13A-88F719D0EF95.png",
      "/images/campaigns/Found It/2E60A9B8-9939-4957-892D-8FCB93937720.png",
      "/images/campaigns/Found It/2F6F2B41-4955-44AB-B82F-EB4F40DEEE09.png",
      "/images/campaigns/Found It/4962A085-CC0D-4AF9-95A0-E20E09BD1823.png",
      "/images/campaigns/Found It/93E9718C-470A-4A70-AEAA-80EC1AB05CCB.png",
      "/images/campaigns/Found It/B7EA6D83-C318-4DE1-8E35-EB92B1650483.png",
      "/images/campaigns/Found It/CC20A9E3-EFB8-46A5-A2AD-157DC7CB7E19.png",
    ],
    instagramUrl: "https://www.instagram.com/melius.branding/",
    tags: ["Packaging", "Visual Identity", "Content", "Candy"],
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
