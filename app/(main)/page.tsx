import type { Metadata } from "next"
import Script from "next/script"

const HOME_TITLE = "Allen P. Green, MD | Plasma Exchange Specialist"

export const metadata: Metadata = {
  title: HOME_TITLE,
  description:
    "Board-certified Clinical Pathologist specializing in therapeutic plasma exchange for longevity, Alzheimer's, autoimmune conditions, and detoxification.",
  openGraph: {
    title: HOME_TITLE,
    description:
      "Board-certified Clinical Pathologist specializing in therapeutic plasma exchange for longevity, Alzheimer's, autoimmune conditions, and detoxification.",
    url: "https://allenpgreenmd.com",
    siteName: "Allen P. Green, MD",
    images: [{ url: "https://allenpgreenmd.com/images/me-and-amicus.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description:
      "Board-Certified Clinical Pathologist at Global Apheresis. Therapeutic plasma exchange for longevity, Alzheimer's, autoimmune conditions, and detox.",
    images: ["https://allenpgreenmd.com/images/me-and-amicus.jpg"],
  },
  alternates: {
    canonical: "https://allenpgreenmd.com",
  },
}
import { HeroSection } from "@/components/hero-section"
import { Ticker } from "@/components/ticker"
import { PlexSection } from "@/components/plex-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ConditionsPreview } from "@/components/conditions-preview"
import { AboutSection } from "@/components/about-section"
import { BookFeature } from "@/components/book-feature"
import { TrainingDifference } from "@/components/training-difference"
import { ResearchPreview } from "@/components/research-preview"
import { BlogSection } from "@/components/blog-section"
import { CTASection } from "@/components/cta-section"

// Scheduled publishing: BlogSection lists the latest three posts, so this page
// needs the same revalidate window as the blog routes. See lib/blog.ts.
export const revalidate = 900

export default function Home() {
  return (
    <>
      <Script
        id="schema-physician"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": "https://allenpgreenmd.com/#physician",
            name: "Allen P. Green, M.D.",
            givenName: "Allen",
            familyName: "Green",
            honorificPrefix: "Dr.",
            honorificSuffix: "M.D.",
            jobTitle: "Associate Medical Director",
            description:
              "Board-Certified Clinical Pathologist specializing in therapeutic plasma exchange for longevity, Alzheimer's disease, autoimmune conditions, and environmental detoxification at Global Apheresis in Mill Valley, CA.",
            url: "https://allenpgreenmd.com",
            image: {
              "@type": "ImageObject",
              url: "https://allenpgreenmd.com/images/press/dr-green-headshot.jpg",
              width: 641,
              height: 801,
            },
            sameAs: [
              "https://www.linkedin.com/in/allen-green-md/",
              "https://www.youtube.com/@allenpgreenmd",
              "https://x.com/AllenPGreenMD",
            ],
            worksFor: {
              "@type": "MedicalClinic",
              "@id": "https://allenpgreenmd.com/#clinic",
              name: "Global Apheresis",
              url: "https://www.globalapheresis.com",
            },
            alumniOf: [
              {
                "@type": "EducationalOrganization",
                name: "Medical University of South Carolina",
              },
              {
                "@type": "EducationalOrganization",
                name: "UT Southwestern Medical Center",
              },
            ],
          }),
        }}
      />
      <Script
        id="schema-clinic"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalClinic",
            "@id": "https://allenpgreenmd.com/#clinic",
            name: "Global Apheresis",
            url: "https://www.globalapheresis.com",
            telephone: "+14159281352",
            email: "DrGreen@allenpgreenmd.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "655 Redwood Highway, Suite 370",
              addressLocality: "Mill Valley",
              addressRegion: "CA",
              postalCode: "94941",
              addressCountry: "US",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 37.9062,
              longitude: -122.5345,
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "08:00",
                closes: "17:00",
              },
            ],
            medicalSpecialty: "Hematologic",
            priceRange: "$$$",
            description:
              "Global Apheresis specializes in therapeutic plasma exchange for longevity, Alzheimer's disease, autoimmune conditions, and environmental detoxification.",
            physician: {
              "@type": "Person",
              "@id": "https://allenpgreenmd.com/#physician",
            },
          }),
        }}
      />
      <HeroSection />
      <Ticker />
      <PlexSection />
      <BenefitsSection />
      <ConditionsPreview />
      <AboutSection />
      <BookFeature />
      <TrainingDifference />
      <ResearchPreview />
      <BlogSection />
      <CTASection />
    </>
  )
}
