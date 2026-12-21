import Link from "next/link"
import { discoveryHref } from "@/lib/links"
import { PLASMA_EXCHANGE_MENU } from "@/components/v2/nav-items"

/** Site-wide footer, rendered once by app/(main)/layout.tsx. Address and phone moved here from the old Clinical practice block. */
export function V2Footer() {
  return (
    <footer className="v2-footer">
      <div className="v2-footer-row">
        <span>
          Global Apheresis · 655 Redwood Highway, Suite 370, Mill Valley, CA 94941 ·{" "}
          <a href="tel:+14159281352">(415) 928-1352</a> ·{" "}
          <a href={discoveryHref("v2-footer")} target="_blank" rel="noopener">
            Book a Discovery Call
          </a>
        </span>
        <span className="v2-footer-social">
          <a href="https://x.com/AllenPGreenMD" target="_blank" rel="noopener">X</a>
          <a href="https://www.youtube.com/@allenpgreenmd" target="_blank" rel="noopener">YouTube</a>
          <a href="https://www.linkedin.com/in/allen-green-md/" target="_blank" rel="noopener">LinkedIn</a>
        </span>
      </div>
      <nav aria-label="Plasma exchange" className="v2-footer-links">
        {PLASMA_EXCHANGE_MENU.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <nav aria-label="Footer" className="v2-footer-links">
        <Link href="/providers">For Providers</Link>
        <Link href="/media-kit">Press Kit</Link>
      </nav>
      <p className="v2-footer-disclosure">
        Disclosure: Dr. Green is Associate Medical Director at Global Apheresis, which offers
        therapeutic plasma exchange. Evidence grades on this site are his own and are not paid
        placements. Content is educational and is not medical advice.
      </p>
      <p>© 2026 Allen P. Green, MD</p>
    </footer>
  )
}
