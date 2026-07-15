"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import AnimatedSection from "./AnimatedSection"

interface Props {
  images: string[]
  title: string
  coverColor: string
}

export default function GallerySection({ images, title, coverColor }: Props) {
  const [open, setOpen] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)
  const lightboxRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const prev = useCallback(
    () => setOpen(i => (i !== null ? (i - 1 + images.length) % images.length : null)),
    [images.length]
  )
  const next = useCallback(
    () => setOpen(i => (i !== null ? (i + 1) % images.length : null)),
    [images.length]
  )

  // Focus management: save trigger element, focus close button on open, restore on close
  useEffect(() => {
    if (open !== null) {
      previousFocusRef.current = document.activeElement as HTMLElement
      requestAnimationFrame(() => closeBtnRef.current?.focus())
    } else {
      previousFocusRef.current?.focus()
      previousFocusRef.current = null
    }
  }, [open])

  useEffect(() => {
    if (open === null) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") { close(); return }
      if (e.key === "ArrowLeft") { prev(); return }
      if (e.key === "ArrowRight") { next(); return }
      if (e.key === "Tab") {
        const el = lightboxRef.current
        if (!el) return
        const focusable = Array.from(el.querySelectorAll<HTMLElement>("button"))
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
          e.preventDefault()
          ;(e.shiftKey ? last : first).focus()
        }
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, close, prev, next])

  useEffect(() => {
    document.body.style.overflow = open !== null ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 50) delta > 0 ? next() : prev()
    touchStartX.current = null
  }

  if (images.length === 0) return null

  return (
    <>
      <section className="bg-cream px-6 md:px-12 lg:px-16 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="mb-8">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-maroon mb-1">Gallery</p>
            <h2
              className="font-display font-bold text-ink uppercase"
              style={{ fontSize: "clamp(20px, 2.5vw, 30px)" }}
            >
              THE WORK
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <AnimatedSection key={img} delay={i * 0.06}>
                <button
                  onClick={() => setOpen(i)}
                  className="w-full group relative block focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
                  aria-label={`View ${title} image ${i + 1} of ${images.length}`}
                >
                  <div
                    className="relative aspect-[3/4] overflow-hidden"
                    style={{ backgroundColor: coverColor }}
                  >
                    <Image
                      src={img}
                      alt={`${title} — ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <svg
                        width="30" height="30" viewBox="0 0 30 30" fill="none"
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <circle cx="15" cy="15" r="14" stroke="white" strokeWidth="1.5" />
                        <path d="M11 15h8M15 11v8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIGHTBOX ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            key="lightbox"
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} gallery`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[300] flex items-center justify-center"
            onClick={close}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="absolute inset-0 bg-black/92" />

            <AnimatePresence mode="wait">
              <motion.img
                key={open}
                src={images[open]}
                alt={`${title} — ${open + 1}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="relative z-10 select-none"
                style={{ maxWidth: "88vw", maxHeight: "84vh", objectFit: "contain" }}
                onClick={e => e.stopPropagation()}
                draggable={false}
              />
            </AnimatePresence>

            {/* Close — 48px touch target */}
            <button
              ref={closeBtnRef}
              onClick={close}
              className="absolute top-5 right-5 z-20 w-12 h-12 flex items-center justify-center text-chalk/60 hover:text-chalk transition-colors"
              aria-label="Close gallery"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>

            {images.length > 1 && (
              <button
                onClick={e => { e.stopPropagation(); prev() }}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center text-chalk/50 hover:text-chalk transition-colors"
                aria-label="Previous image"
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M14 4L7 11l7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}

            {images.length > 1 && (
              <button
                onClick={e => { e.stopPropagation(); next() }}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center text-chalk/50 hover:text-chalk transition-colors"
                aria-label="Next image"
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M8 4l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}

            <p
              aria-live="polite"
              aria-atomic="true"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-chalk/40 text-[11px] font-bold tracking-[0.25em] tabular-nums"
            >
              {open + 1} / {images.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
