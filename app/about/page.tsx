import type { Metadata } from "next"
import Image from "next/image"
import AnimatedSection from "@/components/AnimatedSection"
import ParallaxBackdrop from "@/components/ParallaxBackdrop"
import RedWipeText from "@/components/RedWipeText"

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


export default function AboutPage() {
  return (
    <main>
      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <header className="relative pt-16 pb-20 text-center overflow-hidden">
        <ParallaxBackdrop src="/images/backdrop-design.png" />
        <div className="absolute inset-0 bg-maroon/85" />
        <div className="relative z-10">
          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-cream/80 mb-3">
            ABOUT MELIUS
          </p>
          <h1
            className="font-display font-bold text-chalk uppercase leading-[0.95]"
            style={{ fontSize: "clamp(32px, 6vw, 56px)", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}
          >
            CREATED TO CREATE
          </h1>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full z-10" style={{ height: 64 }}>
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#FEFEFE" />
        </svg>
      </header>

      {/* ── TWO PHASES ───────────────────────────────────────────────────── */}
      <section className="bg-chalk py-12 md:py-16 px-6 md:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2
              className="font-display font-bold text-ink uppercase text-center mb-10"
              style={{ fontSize: "clamp(22px, 3vw, 32px)" }}
            >
              HOW MELIUS GROWS
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-ink/10">
            <AnimatedSection delay={0} className="py-8 md:py-0 md:pr-12">
              <RedWipeText
                dimClassName="font-display font-bold leading-none text-ink/10"
                revealClassName="font-display font-bold leading-none text-maroon"
                style={{ fontSize: 56 }}
              >
                01
              </RedWipeText>
              <p className="mt-2 mb-3">
                <RedWipeText
                  dimClassName="font-bold text-[13px] tracking-[0.08em] uppercase text-ink/30"
                  revealClassName="font-bold text-[13px] tracking-[0.08em] uppercase text-maroon"
                  delay={0.15}
                >
                  CREATIVE PLATFORM
                </RedWipeText>
              </p>
              <p className="text-[14px] leading-relaxed text-ink">
                A mentorship-driven creative platform focused on training undergraduate talent through hands-on work. Students analyze brands, break down what works and what doesn&apos;t, and learn to communicate ideas clearly while developing content creation skills through structured mentorship.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="py-8 md:py-0 md:pl-12">
              <RedWipeText
                dimClassName="font-display font-bold leading-none text-maroon/20"
                revealClassName="font-display font-bold leading-none text-maroon"
                style={{ fontSize: 56 }}
              >
                02
              </RedWipeText>
              <p className="mt-2 mb-3">
                <RedWipeText
                  dimClassName="font-bold text-[13px] tracking-[0.08em] uppercase text-ink/30"
                  revealClassName="font-bold text-[13px] tracking-[0.08em] uppercase text-maroon"
                  delay={0.15}
                >
                  BRANDING AGENCY
                </RedWipeText>
              </p>
              <p className="text-[14px] leading-relaxed text-ink">
                Melius transitions into a full branding agency — channeling trained talent into visual identity, creative direction, campaign concepts, and social-first storytelling for real clients building real recognition.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── FOUNDERS ─────────────────────────────────────────────────────── */}
      <section className="bg-cream py-12 md:py-16 px-6 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2
              className="font-display font-bold text-ink uppercase mb-8"
              style={{ fontSize: "clamp(22px, 3vw, 32px)" }}
            >
              THE FOUNDERS
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-12 max-w-xl mx-auto">
            {[
              { name: "SWECHHA KARN", image: "/images/founders/SwechhaKarn.png" },
              { name: "NAYSA ESCOBAR", image: "/images/founders/NaysaEscobar.png" },
            ].map((founder, i) => (
              <AnimatedSection key={founder.name} delay={i * 0.12} className="flex flex-col items-center gap-4">
                <div className="relative w-40 h-40 rounded-full overflow-hidden border-2 border-ink/10">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover object-top"
                    sizes="160px"
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-ink text-[18px] tracking-wide uppercase">{founder.name}</p>
                  <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon mt-1">NYU ALUMNI</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PANORAMIC IMAGE ──────────────────────────────────────────────── */}
      <div className="overflow-hidden">
        <Image
          src="/images/melius_backdrop.jpeg"
          alt="Melius studio"
          width={1128}
          height={191}
          className="w-full h-auto block"
          sizes="100vw"
        />
      </div>

    </main>
  )
}
