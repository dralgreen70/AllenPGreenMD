"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"

// Seven flat links, matching components/v2/site-header.tsx. Pages dropped from the
// nav (indication pages, series pages, /providers, /media-kit) keep their URLs.
const NAV_LINKS = [
  { href: "/evidence", label: "Evidence Scorecard" },
  { href: "/tpe", label: "Plasma Exchange" },
  { href: "/blog", label: "Blog" },
  { href: "/research", label: "Research" },
  { href: "/book", label: "The Book" },
  { href: "/about", label: "About" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const toggleNav = useCallback(() => {
    setMenuOpen((prev) => {
      document.body.style.overflow = !prev ? "hidden" : ""
      return !prev
    })
  }, [])

  const closeNav = useCallback(() => {
    setMenuOpen(false)
    document.body.style.overflow = ""
  }, [])

  return (
    <>
      <div
        className={`nav-overlay${menuOpen ? " active" : ""}`}
        onClick={closeNav}
        style={{ display: "block" }}
      />
      <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
        <Link href="/" className="nav-brand" onClick={closeNav}>
          <span className="nav-brand-text">
            Allen P. <span>Green</span>, MD
          </span>
        </Link>
        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={closeNav}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className="nav-cta-btn" onClick={closeNav}>
              Work With Me
            </Link>
          </li>
        </ul>
        <button
          className={`nav-toggle${menuOpen ? " active" : ""}`}
          onClick={toggleNav}
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </>
  )
}
