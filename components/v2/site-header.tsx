import Link from "next/link"
import { V2SiteNav } from "@/components/v2/site-nav"

/**
 * Site-wide header, rendered once by app/(main)/layout.tsx for every page.
 * Server component: the shell and brand render on the server; only the nav
 * (active state from the URL, mobile menu, Plasma Exchange dropdown) is a
 * client component, in site-nav.tsx. Link list and active rules: nav-items.ts.
 */
export function V2Header() {
  return (
    <header className="v2-header">
      <nav aria-label="Main" className="v2-nav">
        <Link href="/" className="v2-brand">
          Allen P. Green, MD
        </Link>
        <V2SiteNav />
      </nav>
    </header>
  )
}
