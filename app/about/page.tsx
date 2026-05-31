import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import AnimatedSection from "@/components/AnimatedSection"

export const metadata: Metadata = {
  title: "About",
  description:
    "Melius is a New York branding studio founded by NYU alumni Nasya Escobar and Sweccha Karn. Social-first branding built at the intersection of culture, strategy, and design.",
}

const services = [
  {
    title: "Visual Identity",
    description:
      "A system that travels. Logos, color, type, and assets built to live everywhere from billboards to Stories.",
  },
  {
    title: "Creative Direction",
    description: "We set the aesthetic. You execute with confidence.",
  },
  {
    title: "Campaign Concepts",
    description:
      "Ideas that don't need explaining in a brief. Work that earns attention.",
  },
  {
    title: "Social-First Storytelling",
    description:
      "Content strategy baked into the brand — not bolted on after.",
  },
  {
    title: "Brand Strategy",
    description:
      "Positioning, naming, and messaging that makes your brand feel inevitable before it's explained.",
  },
]

const founders = [
  {
    name: "Nasya Escobar",
    title: "Co-Founder",
    bio: "NYU alumna. Brand strategist and creative director with a deep belief in the power of social-first design. Builds brand worlds that live in culture.",
  },
  {
    name: "Sweccha Karn",
    title: "Co-Founder",
    bio: "NYU alumna. Visual designer and storyteller focused on identities that are clear, immediate, and distinct. Believes every brand should arrive before it's explained.",
  },
]

export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* ── PAGE HEADER ───────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-4">About Melius</p>
          <h1
            className="font-display text-ink leading-none"
            style={{ fontSize: "clamp(48px, 7vw, 88px)" }}
          >
            Social-first.<br />
            Culture-rooted.<br />
            Built to be<br />
            recognized.
          </h1>
        </AnimatedSection>
      </section>

      {/* ── FOUNDERS PHOTO ───────────────────────────────────────────────── */}
      <section className="relative h-[55vw] min-h-[300px] max-h-[600px] overflow-hidden">
        <Image
          src="/images/Melius_branding.jpeg"
          alt="Nasya and Sweccha, Melius founders"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-maroon/20" />
      </section>

      {/* ── STUDIO STORY ─────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-20 md:py-28 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          <AnimatedSection>
            <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-6">The Studio</p>
            <p className="text-ink/80 text-base leading-relaxed mb-5">
              Melius is a New York branding studio founded by NYU alumni Nasya Escobar and Sweccha Karn.
              We build identity systems, campaigns, and creative direction for brands at the start of something.
            </p>
            <p className="text-ink/80 text-base leading-relaxed mb-5">
              We believe branding is recognition — the best brands feel familiar before they&apos;re famous.
              Through visual identity, creative direction, campaign concepts, and social-first storytelling,
              we develop bold brand worlds at the intersection of culture, strategy, and design.
            </p>
            <p className="text-ink/80 text-base leading-relaxed">
              Social-first isn&apos;t a deliverable here. It&apos;s how we think.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-6">What We Do</p>
            <ul className="space-y-0">
              {services.map((s, i) => (
                <li key={s.title} className="border-t border-ink/10 py-5">
                  <p className="font-display text-xl text-ink mb-1">{s.title}</p>
                  <p className="text-sm text-ink/55 leading-relaxed">{s.description}</p>
                </li>
              ))}
              <li className="border-t border-ink/10" />
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FOUNDERS ──────────────────────────────────────────────────────── */}
      <section className="bg-maroon px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-14 md:mb-20">
            <p className="text-xs tracking-[0.25em] uppercase text-chalk/50">The Founders</p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            {founders.map((founder, i) => (
              <AnimatedSection key={founder.name} delay={i * 0.12}>
                {/* Portrait placeholder — replace with real photo */}
                <div className="aspect-[3/4] bg-chalk/8 mb-6 relative overflow-hidden border border-chalk/10">
                  <div className="absolute inset-0 flex items-end p-6">
                    <span
                      className="font-display text-chalk/15 leading-none"
                      style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
                    >
                      {founder.name.split(" ")[0]}
                    </span>
                  </div>
                  {/* TODO: Replace this div with an <Image> once portrait photos are available:
                   *   <Image src="/images/founders/nasya.jpg" alt="Nasya Escobar" fill className="object-cover" />
                   */}
                </div>

                <h3 className="font-display text-chalk text-2xl mb-1">{founder.name}</h3>
                <p className="text-chalk/50 text-xs tracking-[0.2em] uppercase mb-4">{founder.title}</p>
                <p className="text-chalk/65 text-sm leading-relaxed">{founder.bio}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION ───────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-20 md:py-28 max-w-5xl mx-auto text-center">
        <AnimatedSection>
          <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-8">Our Vision</p>
          <blockquote
            className="font-display text-ink leading-tight"
            style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
          >
            &ldquo;To build a new generation of brands that are instantly recognizable,
            culturally relevant, and creatively fearless.&rdquo;
          </blockquote>
        </AnimatedSection>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-14 border-t border-ink/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <AnimatedSection>
            <p className="text-ink/60 text-base">
              Working on something? We&apos;d love to hear about it.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-maroon text-chalk px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-ink transition-colors"
            >
              Start a conversation
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 11L11 1M11 1H4.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
