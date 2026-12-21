"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Link from "next/link"

// Seven flat links, matching components/v2/site-header.tsx. Pages dropped from the
// nav (indication pages, series pages, /providers, /media-kit) keep their URLs.
const PLASMA_EXCHANGE_MENU = [
  { href: "/tpe", label: "What is TPE?" },
  { href: "/research/tpe-evidence", label: "The Science of TPE" },
]

const NAV_LINKS = [
  { href: "/evidence", label: "Evidence Scorecard" },
  { href: "/blog", label: "Blog" },
  { href: "/research", label: "Research" },
  { href: "/book", label: "The Book" },
  { href: "/about", label: "About" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const navLinksRef = useRef<HTMLUListElement>(null)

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
    setDropdownOpen(false)
    document.body.style.overflow = ""
  }, [])

  // On the mobile menu the trigger toggles the submenu; on desktop it opens on hover/focus (CSS).
  const toggleDropdown = useCallback((e: React.MouseEvent) => {
    if (window.innerWidth <= 768) {
      e.preventDefault()
      setDropdownOpen((prev) => !prev)
      requestAnimationFrame(() => {
        if (navLinksRef.current) void navLinksRef.current.offsetHeight
      })
    }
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
        <ul ref={navLinksRef} className={`nav-links${menuOpen ? " open" : ""}`}>
          {NAV_LINKS.slice(0, 1).map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={closeNav}>
                {l.label}
              </Link>
            </li>
          ))}
          <li className={`nav-dropdown${dropdownOpen ? " open" : ""}`}>
            <button type="button" className="nav-dropdown-trigger" aria-haspopup="true" aria-expanded={dropdownOpen} onClick={toggleDropdown}>
              Plasma Exchange
              <svg className="nav-dropdown-arrow" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 1l4 4 4-4" />
              </svg>
            </button>
            <div className="nav-dropdown-menu">
              {PLASMA_EXCHANGE_MENU.map((l) => (
                <Link key={l.href} href={l.href} onClick={closeNav}>
                  {l.label}
                </Link>
              ))}
            </div>
          </li>
          {NAV_LINKS.slice(1).map((l) => (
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
