"use client"

import { useId } from "react"
import { useNewsletterForm } from "@/hooks/use-newsletter-form"

// Chapter 14 of Old Blood, New Life, the same PDF the site's default lead magnet sends.
const CHAPTER_14 = "/downloads/OldBloodNewLife_FreeChapter_Ch14.pdf"

/**
 * Reference Range signup. Posts to the existing /api/subscribe route through
 * the shared hook, so it lands on the same list as every other form on the site.
 */
export function V2NewsletterForm({
  source,
  label,
  tone = "light",
}: {
  source: string
  label?: string
  tone?: "light" | "dark"
}) {
  const id = useId()
  const { email, setEmail, hp, setHp, status, errorMessage, handleSubmit } = useNewsletterForm({
    magnetPath: CHAPTER_14,
    source,
  })

  if (status === "success" || status === "already-subscribed") {
    return (
      <p className={`v2-form-message v2-form-${tone}`} role="status">
        {status === "success"
          ? "You're subscribed. Chapter 14 is downloading now."
          : "You're already subscribed."}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`v2-form v2-form-${tone}`}>
      {label ? (
        <label htmlFor={id} className="v2-form-label">
          {label}
        </label>
      ) : (
        <label htmlFor={id} className="v2-sr-only">
          Email address
        </label>
      )}
      <div className="v2-form-row">
        <input
          id={id}
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === "loading"}
          className="v2-input"
        />
        <input
          type="text"
          name="company"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="v2-honeypot"
        />
        <button type="submit" className="v2-button" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Subscribe"}
        </button>
      </div>
      {status === "error" && <p className="v2-form-error">{errorMessage}</p>}
    </form>
  )
}
