"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { V2NavDropdown } from "@/components/v2/nav-dropdown"
import { NAV_ORDER, PLASMA_EXCHANGE_MENU, activeNavKey } from "@/components/v2/nav-items"

/**
 * The client half of the site header: active-item highlighting (usePathname)
 * and the mobile menu. The header shell and brand stay server-rendered in
 * site-header.tsx. Every page renders this, so keep it small and dependency-free.
 *
 * Desktop: inline links, Plasma Exchange as a hover/tap dropdown.
 * Narrow screens (CSS breakpoint in globals.css): a Menu button opens a
 * drawer with every link, the two Plasma Exchange pages listed under their label.
 */
export function V2SiteNav() {
  const pathname = usePathname()
  const active = activeNavKey(pathname)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) toggleRef.current?.focus()
  }, [])

  // Close on navigation.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // While open: lock page scroll, close on Escape, keep Tab inside the drawer.
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    drawerRef.current?.querySelector<HTMLElement>("a, button")?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close(true)
        return
      }
      if (e.key !== "Tab" || !drawerRef.current) return
      const items = drawerRef.current.querySelectorAll<HTMLElement>("a, button")
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    // Widening past the breakpoint hides the drawer; release the scroll lock too.
    const wide = window.matchMedia("(min-width: 1025px)")
    const onWide = () => wide.matches && setOpen(false)

    document.addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [open, close])

  const linkClass = (isActive: boolean) => (isActive ? "v2-nav-link is-active" : "v2-nav-link")

  return (
    <>
      <div className="v2-nav-links">
        {NAV_ORDER.map((item) =>
          "href" in item ? (
            <Link
              key={item.key}
              href={item.href}
              className={linkClass(active === item.key)}
              aria-current={active === item.key ? "page" : undefined}
            >
              {item.label}
            </Link>
          ) : (
            <V2NavDropdown
              key={item.key}
              label={item.label}
              items={PLASMA_EXCHANGE_MENU}
              active={active === "tpe"}
            />
          ),
        )}
      </div>

      <button
        ref={toggleRef}
        type="button"
        className="v2-menu-toggle"
        aria-expanded={open}
        aria-controls="v2-drawer"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="v2-menu-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        Menu
      </button>

      {open && (
        <>
          <div className="v2-drawer-overlay" onClick={() => close(false)} />
          <div
            ref={drawerRef}
            id="v2-drawer"
            className="v2-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <button type="button" className="v2-drawer-close" onClick={() => close(true)}>
              Close
            </button>
            <ul className="v2-drawer-links">
              {NAV_ORDER.map((item) =>
                "href" in item ? (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className={linkClass(active === item.key)}
                      aria-current={active === item.key ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.key} className="v2-drawer-group">
                    <span className={active === "tpe" ? "v2-drawer-label is-active" : "v2-drawer-label"}>
                      {item.label}
                    </span>
                    <ul>
                      {PLASMA_EXCHANGE_MENU.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className={linkClass(pathname === sub.href)}
                            aria-current={pathname === sub.href ? "page" : undefined}
                            onClick={() => setOpen(false)}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ),
              )}
            </ul>
          </div>
        </>
      )}
    </>
  )
}
