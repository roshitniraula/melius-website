import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import AnimatedSection from "@/components/AnimatedSection"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Melius is a New York branding studio founded by NYU alumni Nasya Escobar and Swechha Karn. Social-first branding built at the intersection of culture, strategy, and design.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Melius — Social-First Branding Studio, New York",
    description:
      "Founded by two NYU alumni. We build brands that feel clear, immediate, and distinct before they're explained. Visual identity, creative direction, and campaign concepts.",
    images: ["/images/Melius_branding.jpeg"],
  },
}

const services = [
  {
    title: "Visual Identity",
    description: "A system that travels. Logos, color, type, and assets built to live everywhere from billboards to Stories.",
  },
  {
    title: "Creative Direction",
    description: "We set the aesthetic. You execute with confidence.",
  },
  {
    title: "Campaign Concepts",
    description: "Ideas that don't need explaining in a brief. Work that earns attention.",
  },
  {
    title: "Social-First Storytelling",
    description: "Content strategy baked into the brand — not bolted on after.",
  },
  {
    title: "Brand Strategy",
    description: "Positioning, naming, and messaging that makes your brand feel inevitable before it's explained.",
  },
]

export default function AboutPage() {
  return (
    <main>
      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <header className="relative pt-16 pb-28 text-center overflow-hidden">
        <Image src="/images/backdrop-design.png" alt="" aria-hidden="true" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10">
          <p className="text-[13px] font-bold tracking-[0.3em] uppercase text-cream/80 mb-3">
            ABOUT MELIUS
          </p>
          <h1
            className="font-display font-bold text-chalk uppercase leading-[0.95]"
            style={{ fontSize: "clamp(44px, 9vw, 88px)", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}
          >
            CREATED TO CREATE
          </h1>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full z-10" style={{ height: 64 }}>
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#FEFEFE" />
        </svg>
      </header>

      {/* ── STORY ────────────────────────────────────────────────────────── */}
      <section className="bg-chalk py-14 md:py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_0.85fr] gap-16 items-start">
          <AnimatedSection>
            <h2
              className="font-display font-bold text-ink uppercase leading-none mb-6"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              BRANDING IS RECOGNITION
            </h2>
            <p className="text-[16px] leading-relaxed text-ink/75 mb-4 max-w-xl">
              Melius is a social-first branding studio built on the belief that branding is recognition. We create brands that feel clear, immediate, and distinct before they are explained.
            </p>
            <p className="text-[16px] leading-relaxed text-ink/75 mb-4 max-w-xl">
              We started with a simple belief: the strongest brands aren&apos;t always the loudest. They&apos;re the ones people remember. The logo on a package, the color of a storefront, the campaign people keep sharing weeks later.
            </p>
            <p className="text-[16px] leading-relaxed text-ink/75 max-w-xl">
              Today, Melius combines strategy, content, and creative thinking to help brands build recognition. Along the way, we create original concepts, analyze the brands shaping culture, and explore what makes people pay attention in the first place.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
              <Image
                src="/images/melius_backdrop.jpeg"
                alt="Melius studio"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── MISSION / VISION ─────────────────────────────────────────────── */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1fr_auto] gap-0 items-stretch">
          <AnimatedSection className="py-10 md:py-0 md:pr-16 border-b md:border-b-0 md:border-r border-ink/10">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-maroon mb-5">OUR MISSION</p>
            <p
              className="font-bold text-ink leading-snug uppercase"
              style={{ fontSize: "clamp(15px, 1.8vw, 20px)" }}
            >
              To train and develop creative talent through hands-on brand analysis and content creation, then channel that talent into building clear, distinctive brand identities for real clients.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.12} className="py-10 md:py-0 md:px-16 border-b md:border-b-0 md:border-r border-ink/10">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-maroon mb-5">OUR VISION</p>
            <p
              className="font-bold text-ink leading-snug uppercase"
              style={{ fontSize: "clamp(15px, 1.8vw, 20px)" }}
            >
              To build a new generation of brands that are instantly recognizable, culturally relevant, and creatively fearless.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="hidden md:block w-56 lg:w-72 pl-10">
            <div className="relative h-full min-h-[220px] rounded-lg overflow-hidden">
              <Image
                src="/images/mission-vision.jpeg"
                alt="Melius brand"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 0px, 18vw"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── TWO PHASES ───────────────────────────────────────────────────── */}
      <section className="bg-chalk py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2
              className="font-display font-bold text-ink uppercase text-center mb-12"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              HOW MELIUS GROWS
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-ink/10">
            <AnimatedSection delay={0} className="py-10 md:py-0 md:pr-14">
              <span
                className="font-display font-bold leading-none text-ink/10"
                style={{ fontSize: 72 }}
              >
                01
              </span>
              <p className="font-bold text-[15px] tracking-[0.08em] uppercase text-maroon mt-2 mb-3">CREATIVE PLATFORM</p>
              <p className="text-[15px] leading-relaxed text-ink/60">
                A mentorship-driven creative platform focused on training undergraduate talent through hands-on work. Students analyze brands, break down what works and what doesn&apos;t, and learn to communicate ideas clearly while developing content creation skills through structured mentorship.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="py-10 md:py-0 md:pl-14">
              <span
                className="font-display font-bold leading-none text-maroon/20"
                style={{ fontSize: 72 }}
              >
                02
              </span>
              <p className="font-bold text-[15px] tracking-[0.08em] uppercase text-maroon mt-2 mb-3">BRANDING AGENCY</p>
              <p className="text-[15px] leading-relaxed text-ink/60">
                Melius transitions into a full branding agency — channeling trained talent into visual identity, creative direction, campaign concepts, and social-first storytelling for real clients building real recognition.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── FOUNDERS ─────────────────────────────────────────────────────── */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2
              className="font-display font-bold text-ink uppercase mb-2"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              THE FOUNDERS
            </h2>
            <p className="text-[13px] font-bold tracking-[0.15em] uppercase text-maroon mb-12">
              NYU ALUMNI · NEW YORK CITY
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-16 max-w-2xl mx-auto">
            {[
              {
                name: "SWECHHA KARN",
                title: "CO-FOUNDER",
                bio: "NYU alumna. Visual designer and storyteller focused on identities that are clear, immediate, and distinct. Believes every brand should arrive before it's explained.",
                image: "/images/founders/SwechhaKarn.png",
              },
              {
                name: "NASYA ESCOBAR",
                title: "CO-FOUNDER",
                bio: "NYU alumna. Brand strategist and creative director with a deep belief in the power of social-first design. Builds brand worlds that live in culture.",
                image: "/images/founders/NaysaEscobar.png",
              },
            ].map((founder, i) => (
              <AnimatedSection key={founder.name} delay={i * 0.12} className="flex flex-col items-center gap-5">
                <div className="relative w-52 h-52 rounded-full overflow-hidden border-2 border-ink/10">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover object-top"
                    sizes="208px"
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-ink text-[22px] tracking-wide uppercase">{founder.name}</p>
                  <p className="text-[12px] font-bold tracking-[0.15em] uppercase text-maroon mt-1 mb-3">{founder.title}</p>
                  <p className="text-[14px] text-ink/60 leading-relaxed max-w-xs mx-auto">{founder.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────── */}
      <section className="bg-chalk py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-maroon mb-3">What We Do</p>
            <h2
              className="font-display font-bold text-ink uppercase mb-10"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              SERVICES
            </h2>
          </AnimatedSection>
          <div>
            {services.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.06}>
                <div className="border-t border-ink/10 py-6">
                  <p className="font-display font-bold text-[20px] text-ink uppercase mb-1">{s.title}</p>
                  <p className="text-[14px] text-ink/50 leading-relaxed max-w-xl">{s.description}</p>
                </div>
              </AnimatedSection>
            ))}
            <div className="border-t border-ink/10" />
          </div>
        </div>
      </section>

      {/* ── TAGLINE CTA ──────────────────────────────────────────────────── */}
      <section
        className="py-16 md:py-20 px-6 text-center"
        style={{
          backgroundColor: "#5E0D1C",
          backgroundImage:
            "radial-gradient(circle at 20% 30%,rgba(255,230,225,0.07),transparent 45%)," +
            "radial-gradient(circle at 85% 75%,rgba(0,0,0,0.55),transparent 55%)," +
            "repeating-radial-gradient(circle at 50% 50%,rgba(0,0,0,0.10) 0,rgba(0,0,0,0.10) 2px,transparent 2px,transparent 6px)",
        }}
      >
        <AnimatedSection>
          <p
            className="font-display font-bold text-chalk uppercase mx-auto max-w-3xl leading-tight"
            style={{ fontSize: "clamp(24px, 4vw, 46px)" }}
          >
            WE OVERTHINK BRANDS SO YOU DON&apos;T HAVE TO
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 mt-8 bg-cream text-maroon font-bold tracking-[0.06em] uppercase text-[14px] px-10 py-4 hover:bg-chalk transition-colors"
          >
            LET&apos;S CONNECT!
          </Link>
        </AnimatedSection>
      </section>
    </main>
  )
}
