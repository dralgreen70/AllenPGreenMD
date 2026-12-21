import Link from "next/link"
import { V2NavDropdown } from "@/components/v2/nav-dropdown"

export const PLASMA_EXCHANGE_MENU = [
  { href: "/tpe", label: "What is TPE?" },
  { href: "/research/tpe-evidence", label: "The Science of TPE" },
]

/**
 * Header for the redesigned pages (homepage, /evidence, /evidence/methodology).
 * Any page that renders <main className="v2-page"> hides the sitewide navbar,
 * footer and newsletter band via the body:has(.v2-page) rules in globals.css,
 * so the current site's chrome is untouched everywhere else. Keep these links in
 * step with components/navbar.tsx.
 */
type Active = "evidence" | "tpe" | "blog" | "research" | "book" | "about" | undefined

export function V2Header({ active }: { active?: Active }) {
  const cls = (key: Active) => (active === key ? "v2-nav-link is-active" : "v2-nav-link")
  return (
    <header className="v2-header">
      <nav aria-label="Main" className="v2-nav">
        <Link href="/" className="v2-brand">
          Allen P. Green, MD
        </Link>
        <div className="v2-nav-links">
          <Link href="/evidence" className={cls("evidence")}>Evidence Scorecard</Link>
          <V2NavDropdown label="Plasma Exchange" items={PLASMA_EXCHANGE_MENU} active={active === "tpe"} />
          <Link href="/blog" className={cls("blog")}>Blog</Link>
          <Link href="/research" className={cls("research")}>Research</Link>
          <Link href="/book" className={cls("book")}>The Book</Link>
          <Link href="/about" className={cls("about")}>About</Link>
          <Link href="/contact" className="v2-nav-link">Work With Me</Link>
        </div>
      </nav>
    </header>
  )
}
