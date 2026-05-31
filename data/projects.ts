/* ─────────────────────────────────────────────────────────────────────────────
 * MELIUS PROJECT DATA
 *
 * To add a new project:
 *   1. Copy one of the objects below and paste it at the end of the array
 *   2. Fill in the fields (see comments on each field)
 *   3. Add project images to /public/images/projects/your-slug/
 *   4. Update the `coverImage` and `images` fields with the file paths
 *
 * To edit an existing project, find it by `title` and update any field.
 * ───────────────────────────────────────────────────────────────────────────── */

export interface Project {
  slug: string          // URL path: /projects/this-value
  title: string         // Display name shown on cards and project pages
  tagline: string       // One-line hook shown on the card
  category: string      // Type of work — shown as a tag
  year: string
  description: string   // 1–2 sentences for the project page intro
  overview: string      // Longer paragraph explaining the work
  coverColor: string    // Placeholder background color until real image is added
  coverImage?: string   // Path to cover image, e.g. "/images/projects/matcha-nyu/cover.jpg"
  images: string[]      // Additional gallery images
  instagramUrl: string  // Link to the Instagram post
  tags: string[]        // Shown as small tags on the project page
}

export const projects: Project[] = [
  {
    slug: "matcha-nyu",
    title: "Matcha × NYU",
    tagline: "What if NYU had a matcha cafe?",
    category: "Campaign Concept",
    year: "2025",
    description:
      "A Gen Z-forward brand concept built around focus, energy, and campus culture. MATCH × NYU positions matcha as the drink of the student who doesn't sleep but still shows up.",
    overview:
      'Visual identity, packaging design, and social-first campaign concept for a fictional matcha cafe collaboration between a premium matcha brand and NYU. The tagline — "FOCUS. ENERGY. ADDICTIVE. MADE FOR NYU." — was designed to live on cups, merch, and Instagram before it lived anywhere else. Every touchpoint was built to feel like something a student would actually post.',
    coverColor: "#2D5016",
    coverImage: undefined, // Replace with: "/images/projects/matcha-nyu/cover.jpg"
    images: [],
    instagramUrl: "https://www.instagram.com/p/DXaZTs-lEKk/",
    tags: ["Brand Concept", "Packaging", "Campus Marketing", "Gen Z"],
  },
  {
    slug: "tropicana-summer",
    title: "Tropicana Summer",
    tagline: "Living summer to the fullest.",
    category: "Campaign Concept",
    year: "2025",
    description:
      "A fictional summer campaign for Tropicana built around the season — sunshine, no sweat, staying hydrated. Social-first from the start.",
    overview:
      'MELIUS MAKES: a full summer campaign reimagining how Tropicana could show up in culture. Packaging redesigned for social shareability, with "PULP / NO PULP" as the campaign\'s central tension — a tiny product decision turned into a personality. The visual system was built to live on Instagram, out-of-home, and in-store simultaneously. Get ready for a splash of Tropicana.',
    coverColor: "#C4500A",
    coverImage: undefined,
    images: [],
    instagramUrl: "https://www.instagram.com/p/DYz2EBslN-z/",
    tags: ["Campaign", "Packaging", "Social-First", "FMCG"],
  },
  {
    slug: "fry-heaven",
    title: "Fry Heaven",
    tagline: "Zero guilt. All in.",
    category: "Visual Identity",
    year: "2025",
    description:
      "A fast-casual french fry concept built for indulgence. Deep blue, high-contrast yellow. Loaded, messy, unapologetic.",
    overview:
      'A full brand system for a fictional fast-casual fry restaurant. "Zero guilt" was positioned as attitude, not a health claim. The work included mascot design, packaging concepts, storefront aesthetics, and a social presence engineered for sharing — because the best fry content is content that spreads. A brand that doesn\'t just serve food, it builds a world around it.',
    coverColor: "#1A2B5E",
    coverImage: undefined,
    images: [],
    instagramUrl: "https://www.instagram.com/p/DXgx0dXlapc/",
    tags: ["Visual Identity", "Food & Beverage", "Mascot", "Packaging"],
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
    coverImage: undefined,
    images: [],
    instagramUrl: "https://www.instagram.com/p/DXpmnw4lClg/",
    tags: ["Visual Identity", "Food & Beverage", "Culture", "Packaging"],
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
