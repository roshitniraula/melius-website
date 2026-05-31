"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
]

export default function Nav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const isHome = pathname === "/"

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16 transition-colors duration-300 ${
          isHome
            ? "bg-transparent"
            : "bg-cream/95 backdrop-blur-sm border-b border-maroon/10"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className={`font-display text-2xl tracking-[0.12em] font-semibold transition-colors ${
            isHome ? "text-chalk" : "text-maroon"
          } hover:opacity-75`}
        >
          MELIUS
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs tracking-[0.2em] uppercase transition-colors ${
                isHome
                  ? pathname === link.href
                    ? "text-chalk"
                    : "text-chalk/70 hover:text-chalk"
                  : pathname === link.href
                  ? "text-maroon"
                  : "text-ink/60 hover:text-maroon"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] w-6 h-5 justify-center"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <motion.span
            className={`block h-px ${isHome || menuOpen ? "bg-chalk" : "bg-maroon"}`}
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className={`block h-px ${isHome || menuOpen ? "bg-chalk" : "bg-maroon"}`}
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.15 }}
          />
          <motion.span
            className={`block h-px ${isHome || menuOpen ? "bg-chalk" : "bg-maroon"}`}
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-maroon flex flex-col items-center justify-center gap-10"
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
                  className="font-display text-5xl text-chalk tracking-wider hover:opacity-60 transition-opacity"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-10 flex gap-6 text-xs tracking-[0.2em] uppercase text-chalk/50"
            >
              <a href="https://instagram.com/melius.branding" target="_blank" rel="noopener noreferrer" className="hover:text-chalk transition-colors">Instagram</a>
              <a href="https://threads.net/@melius.branding" target="_blank" rel="noopener noreferrer" className="hover:text-chalk transition-colors">Threads</a>
              <a href="https://linkedin.com/company/melius-branding" target="_blank" rel="noopener noreferrer" className="hover:text-chalk transition-colors">LinkedIn</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
