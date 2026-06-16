import Link from "next/link"
import Image from "next/image"
import HeroAnimation from "@/components/HeroAnimation"
import ProjectCard from "@/components/ProjectCard"
import AnimatedSection from "@/components/AnimatedSection"
import { projects } from "@/data/projects"

const featuredProjects = projects.slice(0, 8)

const services = [
  { title: "Brand Strategy", description: "Positioning, messaging, and the foundations that shape perception." },
  { title: "Creative Direction", description: "Campaign concepts, visual systems, and content direction." },
  { title: "Content", description: "Social-first content built for modern platforms and audiences." },
  { title: "Brand Audits", description: "Honest analysis of what's working, what's not, and where opportunity exists." },
]

export default function Home() {
  return (
    <main>
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative pt-20 pb-[148px] text-center overflow-hidden">
        <Image
          src="/images/backdrop-design.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-maroon/85" />
        <HeroAnimation />

        {/* Wavy SVG divider */}
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full z-10"
          style={{ height: 64 }}
        >
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#FEFEFE" />
        </svg>
      </section>

      {/* ── INTRO: HEADLINE + VIDEO ───────────────────────────────────────── */}
      <section className="relative z-10 bg-chalk pt-4 pb-10 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <AnimatedSection delay={0.12} className="flex justify-center">
            {/* Phone mockup — tilted, overlaps hero above */}
            <div style={{ transform: "rotate(-8deg)", width: 270, position: "relative", marginTop: "-100px" }}>
              {/* Shell */}
              <div style={{ background: "#0d0d0d", borderRadius: "2.8rem", padding: 10, border: "1px solid rgba(255,255,255,0.07)", boxShadow: "0 40px 100px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.3)" }}>
                {/* Screen */}
                <div style={{ position: "relative", overflow: "hidden", borderRadius: "2.2rem", background: "#ffffff", aspectRatio: "9/19.5" }}>
                  {/* Dynamic island */}
                  <div style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", zIndex: 10, background: "#0d0d0d", borderRadius: 999, width: 88, height: 24 }} />
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ position: "absolute", top: "6%", bottom: "6%", left: 0, right: 0, width: "100%", height: "88%", objectFit: "cover" }}
                  >
                    <source src="/images/Other Materials/Screen Recording.mp4" type="video/mp4" />
                    <source src="/images/Other Materials/Screen Recording.mov" type="video/quicktime" />
                  </video>
                </div>
              </div>
              {/* Power button (right) */}
              <div style={{ position: "absolute", top: 110, right: -3, width: 3, height: 62, background: "rgba(255,255,255,0.11)", borderRadius: "0 2px 2px 0" }} />
              {/* Volume buttons (left) */}
              <div style={{ position: "absolute", top: 84, left: -3, width: 3, height: 36, background: "rgba(255,255,255,0.11)", borderRadius: "2px 0 0 2px" }} />
              <div style={{ position: "absolute", top: 132, left: -3, width: 3, height: 36, background: "rgba(255,255,255,0.11)", borderRadius: "2px 0 0 2px" }} />
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <p className="text-[13px] font-bold tracking-[0.08em] uppercase text-ink mb-3">
              A BRANDING STUDIO FOR BRANDS WITH A POINT OF VIEW.
            </p>
            <h2
              className="font-display font-bold text-ink leading-[0.94] uppercase mb-6"
              style={{ fontSize: "clamp(26px, 4.5vw, 60px)" }}
            >
              WE BRAND THINGS<br />PEOPLE REMEMBER
            </h2>
            <p className="text-[17px] text-ink/65 mb-8 max-w-xl leading-relaxed">
              Strategy, content, and creative direction rooted in culture
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[14px] px-10 py-4 hover:bg-ink transition-colors"
            >
              VIEW PROJECTS
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 12L12 1M12 1H4.5M12 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── SERVICES / THREE PILLARS ──────────────────────────────────────── */}
      <section className="relative overflow-hidden -mt-6 py-16 md:py-20 px-6 md:px-10">
        <Image src="/images/belowvideo.png" alt="" aria-hidden="true" fill className="object-cover blur-[2px] scale-105" sizes="100vw" />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-6 items-center">
          {/* Melius Takes */}
          <AnimatedSection delay={0} className="border-b md:border-b-0 md:border-r border-cream/15 pb-10 md:pb-0 pr-0 md:pr-10">
            <a
              href="https://www.linkedin.com/company/meliusbranding/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center text-center group transition-transform duration-300 hover:scale-110"
            >
              <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="#F0E9E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover:opacity-100 transition-opacity">
                <path d="M50 18 C34 18 24 30 24 44 C24 55 31 60 35 66 C37 69 38 72 38 76 L62 76 C62 72 63 69 65 66 C69 60 76 55 76 44 C76 30 66 18 50 18 Z" />
                <path d="M42 82 L58 82 M44 88 L56 88" />
                <path d="M50 8 L50 2 M22 20 L18 16 M78 20 L82 16 M14 44 L8 44 M86 44 L92 44" />
              </svg>
              <p className="mt-6 font-display font-extrabold text-cream uppercase tracking-[0.12em] text-[22px]">
                MELIUS TAKES
              </p>
            </a>
          </AnimatedSection>

          {/* Melius Makes */}
          <AnimatedSection delay={0.1} className="border-b md:border-b-0 md:border-r border-cream/15 pb-10 md:pb-0 pr-0 md:pr-10">
            <Link
              href="/projects"
              className="flex flex-col items-center text-center group transition-transform duration-300 hover:scale-110"
            >
              <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="#F0E9E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover:opacity-100 transition-opacity">
                <circle cx="50" cy="50" r="34" />
                <rect x="34" y="40" width="22" height="20" rx="4" />
                <path d="M56 46 L68 41 L68 59 L56 54 Z" />
              </svg>
              <p className="mt-6 font-display font-extrabold text-cream uppercase tracking-[0.12em] text-[22px]">
                MELIUS MAKES
              </p>
            </Link>
          </AnimatedSection>

          {/* Brand Consulting */}
          <AnimatedSection delay={0.2}>
            <Link
              href="/contact"
              className="flex flex-col items-center text-center group transition-transform duration-300 hover:scale-110"
            >
              <svg width="80" height="80" viewBox="0 0 110 100" fill="none" stroke="#F0E9E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover:opacity-100 transition-opacity">
                <rect x="14" y="24" width="56" height="40" rx="3" />
                <path d="M10 70 L74 70" />
                <circle cx="42" cy="38" r="6" />
                <path d="M32 54 C32 47 52 47 52 54" />
                <rect x="76" y="38" width="26" height="44" rx="5" />
                <circle cx="89" cy="54" r="4.5" />
                <path d="M81 70 C81 65 97 65 97 70" />
              </svg>
              <p className="mt-6 font-display font-extrabold text-cream uppercase tracking-[0.12em] text-[22px]">
                BRAND CONSULTING
              </p>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── ABOUT TEASER ──────────────────────────────────────────────────── */}
      <section className="bg-chalk py-12 md:py-16 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center" style={{ gridTemplateColumns: "3fr 2fr" }}>
          <AnimatedSection>
            <p className="font-display font-bold text-[24px] tracking-[0.06em] uppercase text-ink mb-1">
              ABOUT MELIUS
            </p>
            <h2
              className="font-display font-bold text-maroon uppercase leading-[0.95] mb-6"
              style={{ fontSize: "clamp(36px, 5vw, 58px)" }}
            >
              CREATED TO CREATE
            </h2>
            <p className="text-[16px] leading-relaxed text-ink/75 mb-4 max-w-lg">
              Founded by NYU alumni, Melius is a branding studio exploring the intersection of marketing, culture, and creativity.
            </p>
            <p className="text-[16px] leading-relaxed text-ink/75 mb-4 max-w-lg">
              We started with a simple belief: the strongest brands aren&apos;t always the loudest. They&apos;re the ones people remember. The logo on a package, the color of a storefront, the campaign people keep sharing weeks later. Those details shape how a brand lives in someone&apos;s mind.
            </p>
            <p className="text-[16px] leading-relaxed text-ink/75 mb-8 max-w-lg">
              Today, Melius combines strategy, content, and creative thinking to help brands build recognition. Along the way, we create original concepts, analyze the brands shaping culture, and explore what makes people pay attention in the first place.
            </p>
            <Link
              href="/about"
              className="font-bold tracking-[0.06em] uppercase text-[14px] text-maroon border-b-2 border-maroon pb-0.5 hover:text-ink hover:border-ink transition-colors"
            >
              READ OUR STORY →
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden max-w-sm mx-auto w-full">
              <Image
                src="/images/about-section.png"
                alt="Melius studio"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CLIENT LOGOS MARQUEE ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-7">
        <Image src="/images/backdrop-design.png" alt="" aria-hidden="true" fill className="object-cover scale-125" sizes="100vw" />
        <div className="absolute inset-0 bg-maroon/85" />
        <div
          className="relative z-10 flex w-max text-cream melius-marquee"
          style={{ animation: "melMarquee 36s linear infinite" }}
        >
          {[0, 1].map((dupe) => (
            <div key={dupe} className="flex items-center" aria-hidden={dupe === 1}>
              {[
                { label: "COLOMBIAN GREEN", sub: "EST · 2025" },
                null,
                { label: "LATE NIGHT BRINE" },
                null,
                { label: "KOOL CHERRY", sub: "CLIENT" },
                null,
                { label: "JOYRIDE" },
                null,
                { label: "FOUND IT" },
                null,
                { label: "PIGEON CLUB" },
                null,
              ].map((item, i) =>
                item === null ? (
                  <span key={i} className="w-px h-8 bg-cream/25 mx-1" />
                ) : (
                  <span
                    key={i}
                    className="flex flex-col items-center justify-center px-10 min-w-[160px] text-center font-display font-bold uppercase text-[20px] tracking-[0.1em]"
                  >
                    {item.label}
                    {item.sub && (
                      <span className="text-[9px] tracking-[0.3em] opacity-50 mt-0.5 font-sans font-bold not-italic">
                        {item.sub}
                      </span>
                    )}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── SELECTED PROJECTS ─────────────────────────────────────────────── */}
      <section className="bg-chalk py-10 md:py-14 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-maroon mb-2">
                MELIUS MAKES
              </p>
              <h2
                className="font-display font-bold text-ink uppercase"
                style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
              >
                SELECTED WORK
              </h2>
            </div>
            <Link
              href="/projects"
              className="hidden md:flex items-center gap-2 text-[12px] font-bold tracking-[0.15em] uppercase text-ink/40 hover:text-maroon transition-colors"
            >
              All projects
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 11L11 1M11 1H4.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {featuredProjects.slice(0, 2).map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} sizes="(max-width: 640px) 100vw, 33vw" />
            ))}
          </div>

          <AnimatedSection className="mt-6 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[13px] px-10 py-4 hover:bg-ink transition-colors"
            >
              VIEW ALL PROJECTS
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 12L12 1M12 1H4.5M12 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────────── */}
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
    </main>
  )
}
