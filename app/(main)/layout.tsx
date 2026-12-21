import { ClientInit } from "@/components/client-init"
import { V2Header } from "@/components/v2/site-header"
import { V2Footer } from "@/components/v2/site-footer"

// Site-wide chrome. The previous header, footer and newsletter band
// (components/navbar.tsx, site-footer.tsx, newsletter-sitewide.tsx) are kept,
// unreferenced, so this can be reverted by restoring them here.
export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ClientInit />
      <V2Header />
      {children}
      <V2Footer />
    </>
  )
}
