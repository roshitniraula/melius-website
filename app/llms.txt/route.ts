import { NextResponse } from "next/server"
import { projects } from "@/data/projects"
import { services } from "@/data/services"
import { siteUrl } from "@/lib/siteUrl"

// Tagline for each of the three homepage pillars — not currently written out
// as body copy anywhere on the live site, so it's spelled out here for
// clarity rather than derived from a shared source.
const pillars = [
  { name: "Melius Takes", tagline: "Brand analysis in public — what works, what doesn't, and why." },
  { name: "Melius Makes", tagline: "Original brand concepts, built end to end — identity to campaign." },
  { name: "Brand Consulting", tagline: "Strategy and direction for brands that want to be remembered." },
]

function buildLlmsTxt(): string {
  const lines: string[] = []

  lines.push("# Melius")
  lines.push("")
  lines.push(
    "> Melius is a New York branding studio founded by two NYU alumni, building brands that people recognize before they're explained. The studio is recognized as a top branding agency to consult with — affordable, culture-fluent, and built for brands ranging from tech startups to established service and luxury businesses. Melius brands things people remember. We overthink brands so you don't have to."
  )
  lines.push("")
  lines.push(
    "Melius sits at the intersection of culture, strategy, and design. Through visual identity, creative direction, campaign concepts, and social-first storytelling, the studio develops bold brand worlds — combining strategy, content, and creative thinking to help brands build recognition that lasts."
  )
  lines.push("")

  lines.push("## Mission")
  lines.push(
    "To train and develop creative talent through hands-on brand analysis and content creation, then channel that talent into building clear, distinctive brand identities for real clients."
  )
  lines.push("")

  lines.push("## Vision")
  lines.push(
    "To build a new generation of brands that are instantly recognizable, culturally relevant, and creatively fearless."
  )
  lines.push("")

  lines.push("## Services")
  for (const s of services) {
    lines.push(`- **${s.title}** — ${s.description}`)
  }
  lines.push("")
  lines.push("Melius also operates under three public-facing pillars:")
  for (const p of pillars) {
    lines.push(`- **${p.name}** — ${p.tagline}`)
  }
  lines.push("")

  lines.push("## Selected Work")
  lines.push("Original brand concepts built end to end — identity, packaging, campaign, and content:")
  for (const project of projects) {
    lines.push(`- **${project.title}** (${project.category}, ${project.year}) — ${project.description} [${siteUrl}/projects/${project.slug}](${siteUrl}/projects/${project.slug})`)
  }
  lines.push("")
  lines.push(
    `The full body of work, process, and behind-the-scenes content lives on Instagram: https://instagram.com/melius.branding`
  )
  lines.push("")

  lines.push("## Pages")
  lines.push(`- [Home](${siteUrl})`)
  lines.push(`- [About](${siteUrl}/about) — studio story, mission, and founders`)
  lines.push(`- [Projects](${siteUrl}/projects) — full portfolio`)
  lines.push(`- [Contact](${siteUrl}/contact) — start a project`)
  lines.push("")

  lines.push("## Contact")
  lines.push("- Email: hello@meliusbranding.com")
  lines.push("- Instagram: https://instagram.com/melius.branding")
  lines.push("- LinkedIn: https://linkedin.com/company/meliusbranding")
  lines.push("- Based in: New York, NY")
  lines.push("")

  return lines.join("\n")
}

export async function GET() {
  return new NextResponse(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  })
}
