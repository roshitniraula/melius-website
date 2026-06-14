"use client"

import { useState } from "react"

type Status = "idle" | "sending" | "success" | "fallback" | "error"

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus("success")
      } else if (res.status === 503) {
        setStatus("fallback")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="bg-cream rounded-xl p-10 text-center">
        <div className="w-px h-12 bg-maroon/30 mx-auto mb-6" />
        <p className="font-display font-bold text-maroon uppercase mb-3" style={{ fontSize: "clamp(22px, 3vw, 32px)" }}>
          Thanks — we&apos;ll be in touch.
        </p>
        <p className="text-ink/50 text-[14px] leading-relaxed max-w-xs mx-auto">
          We read every message and reply within a few days.
        </p>
        <a
          href="https://instagram.com/melius.branding"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 text-[12px] font-bold tracking-[0.15em] uppercase text-maroon hover:text-ink transition-colors"
        >
          @melius.branding →
        </a>
      </div>
    )
  }

  if (status === "fallback") {
    return (
      <div className="bg-cream rounded-xl p-10 text-center">
        <div className="w-px h-12 bg-maroon/30 mx-auto mb-6" />
        <p className="font-display font-bold text-maroon uppercase mb-3" style={{ fontSize: "clamp(22px, 3vw, 32px)" }}>
          Reach Us Directly
        </p>
        <p className="text-ink/50 text-[14px] leading-relaxed max-w-xs mx-auto mb-6">
          Drop us a line and we&apos;ll reply within a few days.
        </p>
        <a
          href="mailto:hello@meliusbranding.com"
          className="inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.1em] uppercase text-maroon hover:text-ink transition-colors"
        >
          hello@meliusbranding.com →
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7">
      <h2
        className="font-display font-bold text-ink uppercase mb-1"
        style={{ fontSize: "clamp(22px, 3vw, 32px)" }}
      >
        TELL US ABOUT YOUR BRAND
      </h2>

      {/* Name */}
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-name" className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon">
          YOUR NAME *
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          placeholder="Jane Doe"
          className="bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-[15px] text-ink placeholder:text-ink/25 outline-none transition-colors"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-email" className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon">
          EMAIL *
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          placeholder="jane@brand.com"
          className="bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-[15px] text-ink placeholder:text-ink/25 outline-none transition-colors"
        />
      </div>

      {/* Brand / Company */}
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-brand" className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon">
          BRAND OR COMPANY
        </label>
        <input
          id="contact-brand"
          type="text"
          name="brand"
          placeholder="What's the name of your brand?"
          className="bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-[15px] text-ink placeholder:text-ink/25 outline-none transition-colors"
        />
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon">
          WHAT ARE YOU BUILDING? *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your brand, your audience, and what recognition looks like for you."
          className="bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-[15px] text-ink placeholder:text-ink/25 outline-none transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 self-start bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[14px] px-10 py-4 hover:bg-ink transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "SENDING…" : "SEND IT →"}
      </button>

      {status === "error" && (
        <div role="alert" className="border-l-2 border-maroon pl-4">
          <p className="text-[13px] text-ink/70 mb-1">
            Something went wrong on our end.
          </p>
          <p className="text-[13px] text-ink/70">
            Email us directly at{" "}
            <a
              href="mailto:hello@meliusbranding.com"
              className="text-maroon underline font-bold hover:text-ink transition-colors"
            >
              hello@meliusbranding.com
            </a>
            {" "}— we reply within a few days.
          </p>
        </div>
      )}
    </form>
  )
}
