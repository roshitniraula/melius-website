"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Let's Connect!" },
]

// "/" uses exact match; all other routes use prefix match so nested
// pages (e.g. /projects/[slug]) keep their parent link highlighted.
function isActive(href: string, pathname: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export default function Nav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  // Close on Escape key; restore focus to hamburger when menu closes
  useEffect(() => {
    if (!menuOpen) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false)
        hamburgerRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [menuOpen])

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      {/* z-50 keeps nav above page content; mobile menu uses z-40 so it sits below nav */}
      <nav aria-label="Main" className="sticky top-0 z-50 flex items-center justify-between bg-ink px-6 md:px-10 h-16 border-b border-white/10">
        {/* Logo */}
        <Link href="/" className="hover:opacity-70 transition-opacity">
          <span
            className="font-display font-bold text-chalk uppercase"
            style={{ fontSize: 20, letterSpacing: "0.12em" }}
          >
            MELIUS
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href, pathname) ? "page" : undefined}
              className={`text-[13px] font-bold tracking-[0.08em] uppercase transition-colors ${
                isActive(link.href, pathname)
                  ? "text-chalk"
                  : "text-chalk/55 hover:text-chalk"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          ref={hamburgerRef}
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] w-6 h-5 justify-center"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <motion.span
            className="block h-px bg-chalk"
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block h-px bg-chalk"
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.15 }}
          />
          <motion.span
            className="block h-px bg-chalk"
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-ink flex flex-col items-center justify-center gap-10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(link.href, pathname) ? "page" : undefined}
                  className="font-bold text-chalk uppercase hover:opacity-50 transition-opacity"
                  style={{ fontSize: "clamp(28px, 9vw, 44px)", letterSpacing: "0.1em" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-10 flex gap-6 text-[11px] tracking-[0.2em] uppercase text-chalk/40"
            >
              <a href="https://instagram.com/melius.branding" target="_blank" rel="noopener noreferrer" className="hover:text-chalk transition-colors">Instagram</a>
              <a href="https://threads.net/@melius.branding" target="_blank" rel="noopener noreferrer" className="hover:text-chalk transition-colors">Threads</a>
              <a href="https://linkedin.com/company/meliusbranding" target="_blank" rel="noopener noreferrer" className="hover:text-chalk transition-colors">LinkedIn</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
