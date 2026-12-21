"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

/**
 * Lightweight dropdown for the v2 header. Opens on hover or focus at desktop
 * widths (CSS) and on tap or click everywhere (state); closes on Escape,
 * an outside click, or choosing a link.
 */
export function V2NavDropdown({
  label,
  items,
  active,
}: {
  label: string
  items: { href: string; label: string }[]
  active?: boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={ref} className={`v2-dropdown${open ? " is-open" : ""}`}>
      <button
        type="button"
        className={`v2-nav-link v2-dropdown-trigger${active ? " is-active" : ""}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        {label}
        <svg className="v2-dropdown-arrow" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>
      <div className="v2-dropdown-menu">
        {items.map((i) => (
          <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>
            {i.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
