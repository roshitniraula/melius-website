"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
]

function isActive(href: string, pathname: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [hidden, setHidden] = useState(false)
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)
  const prefersReduced = useReducedMotion()
  const { scrollY } = useScroll()

  // Close on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Escape closes the menu and returns focus to the toggle button
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  // Hide on scroll-down past 100px, reappear on any scroll-up. Never hide
  // while the mobile menu is open.
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (open) {
      setHidden(false)
      return
    }
    const previous = scrollY.getPrevious() ?? 0
    setHidden(latest > previous && latest > 100)
  })

  const activeHref = hoveredHref ?? navLinks.find((l) => isActive(l.href, pathname))?.href

  return (
    <motion.nav
      aria-label="Main"
      className="sticky top-0 z-50 bg-ink px-4 sm:px-6 md:px-10 h-14 border-b border-white/10"
      animate={{ y: hidden && !prefersReduced ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="max-w-5xl mx-auto h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="hover:opacity-70 transition-opacity shrink-0">
          <span
            className="font-display font-bold text-chalk uppercase"
            style={{ fontSize: 17, letterSpacing: "0.12em" }}
          >
            MELIUS
          </span>
        </Link>

        {/* Nav links — inline on tablet+ */}
        <div className="hidden sm:flex items-center gap-6 md:gap-8" onMouseLeave={() => setHoveredHref(null)}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href, pathname) ? "page" : undefined}
              onMouseEnter={() => setHoveredHref(link.href)}
              className={`relative pb-1 text-[12px] font-bold tracking-[0.08em] uppercase transition-colors whitespace-nowrap ${
                isActive(link.href, pathname)
                  ? "text-chalk"
                  : "text-chalk/55 hover:text-chalk"
              }`}
            >
              {link.label}
              {activeHref === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-chalk"
                  transition={prefersReduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Hamburger — mobile only */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="sm:hidden flex flex-col items-center justify-center gap-[5px] w-10 h-10 -mr-2"
        >
          <span className={`block w-5 h-[1.5px] bg-chalk transition-transform ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`block w-5 h-[1.5px] bg-chalk transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-[1.5px] bg-chalk transition-transform ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div
          id="mobile-nav-menu"
          className="sm:hidden absolute top-full left-0 w-full bg-ink border-b border-white/10 px-4 py-4 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href, pathname) ? "page" : undefined}
              className={`text-[13px] font-bold tracking-[0.08em] uppercase py-3 transition-colors ${
                isActive(link.href, pathname)
                  ? "text-chalk"
                  : "text-chalk/55 hover:text-chalk"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </motion.nav>
  )
}
