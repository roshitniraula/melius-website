"use client"

import { useState } from "react"

type Status = "idle" | "sending" | "success" | "fallback" | "error"

const interests = [
  "30 MINUTE CONSULT",
  "BRAND REFRESH",
  "BRAND STRATEGY",
  "SOCIAL STRATEGY",
]

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [selected, setSelected] = useState<string | null>(null)
  const [invalid, setInvalid] = useState<{ name?: boolean; email?: boolean }>({})

  function handleFieldValidity(e: React.FocusEvent<HTMLInputElement> | React.ChangeEvent<HTMLInputElement>) {
    const field = e.currentTarget.name as "name" | "email"
    if (e.currentTarget.validity.valid) {
      setInvalid((prev) => ({ ...prev, [field]: false }))
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const nameInput = form.elements.namedItem("name") as HTMLInputElement
    const emailInput = form.elements.namedItem("email") as HTMLInputElement
    const nameValid = nameInput.checkValidity()
    const emailValid = emailInput.checkValidity()

    if (!nameValid || !emailValid) {
      setInvalid({ name: !nameValid, email: !emailValid })
      ;(nameValid ? emailInput : nameInput).focus()
      return
    }

    setStatus("sending")

    const data = {
      ...Object.fromEntries(new FormData(form)),
      interest: selected ?? "",
    }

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
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
      {/* Name */}
      <div className="relative flex flex-col gap-2">
        <label htmlFor="contact-name" className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon">
          NAME *
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          placeholder="Jane Doe"
          aria-invalid={invalid.name || undefined}
          onChange={handleFieldValidity}
          onBlur={handleFieldValidity}
          className="peer bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-[15px] text-ink placeholder:text-ink/25 outline-none transition-colors"
        />
        <span className={`pointer-events-none absolute left-0 bottom-0 h-[2px] w-full origin-left bg-maroon transition-transform duration-300 peer-focus:scale-x-100 ${invalid.name ? "scale-x-100" : "scale-x-0"}`} />
        {invalid.name && <p className="text-[12px] text-maroon">Enter your name</p>}
      </div>

      {/* Brand or Organization */}
      <div className="relative flex flex-col gap-2">
        <label htmlFor="contact-brand" className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon">
          BRAND OR ORGANIZATION
        </label>
        <input
          id="contact-brand"
          type="text"
          name="brand"
          placeholder="What's the name of your brand?"
          className="peer bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-[15px] text-ink placeholder:text-ink/25 outline-none transition-colors"
        />
        <span className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-full origin-left scale-x-0 bg-maroon transition-transform duration-300 peer-focus:scale-x-100" />
      </div>

      {/* Email */}
      <div className="relative flex flex-col gap-2">
        <label htmlFor="contact-email" className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon">
          EMAIL *
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          placeholder="jane@brand.com"
          aria-invalid={invalid.email || undefined}
          onChange={handleFieldValidity}
          onBlur={handleFieldValidity}
          className="peer bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-[15px] text-ink placeholder:text-ink/25 outline-none transition-colors"
        />
        <span className={`pointer-events-none absolute left-0 bottom-0 h-[2px] w-full origin-left bg-maroon transition-transform duration-300 peer-focus:scale-x-100 ${invalid.email ? "scale-x-100" : "scale-x-0"}`} />
        {invalid.email && <p className="text-[12px] text-maroon">Enter a valid email</p>}
      </div>

      {/* Interest selector */}
      <div className="flex flex-col gap-4">
        <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-maroon">
          WHAT ARE YOU MOST INTERESTED IN?
        </p>
        <div className="flex flex-wrap gap-3">
          {interests.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSelected(selected === option ? null : option)}
              className={`border font-bold tracking-[0.06em] uppercase text-[12px] px-5 py-2.5 transition-colors ${
                selected === option
                  ? "bg-maroon text-chalk border-maroon"
                  : "border-ink/20 text-ink/60 hover:border-maroon hover:text-maroon"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 self-start bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[14px] px-10 py-4 hover:bg-ink transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "SENDING…" : "SUBMIT"}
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
