/**
 * Site-wide navigation: the link list and the active-item rule. Plain data and a
 * pure function, so the client nav component stays small and this stays testable.
 */
export type NavKey = "evidence" | "tpe" | "blog" | "research" | "book" | "about" | "contact"

export interface NavLinkItem {
  key: NavKey
  label: string
  href: string
}

export const PLASMA_EXCHANGE_MENU = [
  { href: "/tpe", label: "What is TPE?" },
  { href: "/research/tpe-evidence", label: "The Science of TPE" },
  { href: "/tpe-alzheimers", label: "Alzheimer's Disease" },
  { href: "/tpe-longevity", label: "Longevity" },
  { href: "/tpe-autoimmune", label: "Autoimmune Conditions" },
  { href: "/tpe-detox", label: "Detoxification" },
]

/** Top-level order. Plasma Exchange (key "tpe") renders as a dropdown of PLASMA_EXCHANGE_MENU. */
export const NAV_ORDER: (NavLinkItem | { key: "tpe"; label: string })[] = [
  { key: "evidence", label: "Evidence Scorecard", href: "/evidence" },
  { key: "tpe", label: "Plasma Exchange" },
  { key: "blog", label: "Blog", href: "/blog" },
  { key: "research", label: "Research", href: "/research" },
  { key: "book", label: "The Book", href: "/book" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
]

function under(pathname: string, base: string): boolean {
  return pathname === base || pathname.startsWith(base + "/")
}

/**
 * Which top-level item a path belongs to. /research/tpe-evidence is checked
 * before /research so it lands under Plasma Exchange. /tpe-alzheimers and the
 * other indication pages share the /tpe prefix on purpose.
 */
export function activeNavKey(pathname: string | null): NavKey | undefined {
  if (!pathname) return undefined
  if (under(pathname, "/evidence")) return "evidence"
  if (pathname.startsWith("/tpe") || under(pathname, "/research/tpe-evidence")) return "tpe"
  if (under(pathname, "/blog")) return "blog"
  if (under(pathname, "/research")) return "research"
  if (under(pathname, "/book")) return "book"
  if (under(pathname, "/about")) return "about"
  if (under(pathname, "/contact")) return "contact"
  return undefined
}
