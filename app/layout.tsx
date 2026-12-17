import type { Metadata } from "next"
import { Outfit, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" })
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://allenpgreenmd.com"),
  title: "Dr. Allen Green | Therapeutic Plasma Exchange",
  description:
    "Board-Certified Clinical Pathologist at Global Apheresis. Therapeutic plasma exchange for longevity, Alzheimer's, autoimmune conditions, and detox.",
  openGraph: {
    title: "Dr. Allen Green | Therapeutic Plasma Exchange",
    description:
      "Board-Certified Clinical Pathologist at Global Apheresis. Therapeutic plasma exchange for longevity, Alzheimer's, autoimmune conditions, and detox.",
    images: [{ url: "https://allenpgreenmd.com/images/me-and-amicus.jpg", width: 1200, height: 630 }],
    url: "https://allenpgreenmd.com",
    siteName: "Allen P. Green, MD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Allen Green | Therapeutic Plasma Exchange",
    description:
      "Board-Certified Clinical Pathologist at Global Apheresis. Therapeutic plasma exchange for longevity, Alzheimer's, autoimmune conditions, and detox.",
    images: ["https://allenpgreenmd.com/images/me-and-amicus.jpg"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-M96CELHBYV"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M96CELHBYV');
          `}
        </Script>
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Allen P. Green, MD",
              url: "https://allenpgreenmd.com",
            }),
          }}
        />
        <Script
          id="schema-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Allen P. Green, MD",
              url: "https://allenpgreenmd.com",
              logo: "https://allenpgreenmd.com/images/me-and-amicus.jpg",
              sameAs: [
                "https://www.linkedin.com/in/allen-green-md/",
                "https://www.youtube.com/@allenpgreenmd",
                "https://x.com/AllenPGreenMD",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-415-448-6839",
                email: "DrGreen@allenpgreenmd.com",
                contactType: "customer service",
                areaServed: "US",
                availableLanguage: "English",
              },
            }),
          }}
        />
      </head>
      <body className={`${outfit.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
