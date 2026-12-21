import type { Metadata } from "next"
import Link from "next/link"
import { getAllPosts } from "@/lib/blog"
import {
  GRADE_ORDER,
  GRADE_SCALE,
  REFERENCE_BASELINE,
  latestReview,
  scorecard,
} from "@/content/evidence/scorecard"
import { GradeBadge } from "@/components/evidence/scorecard-ui"
import { EvidenceIndex } from "@/components/evidence/evidence-index"
import { V2Header } from "@/components/v2/site-header"
import { V2Footer } from "@/components/v2/site-footer"
import { V2NewsletterForm } from "@/components/v2/newsletter-form"

// Rows link to their blog post only once it is published; scheduled posts
// appear on the same revalidate window as the blog routes. See lib/blog.ts.
export const revalidate = 900

const PAGE_URL = "https://allenpgreenmd.com/evidence"
const TITLE = "The Longevity Evidence Scorecard | Dr. Green"
const DESCRIPTION = `${scorecard.length} longevity therapies, tests and practices graded on one question: do they improve human health outcomes once the harms are counted?`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Allen P. Green, MD",
    type: "website",
    images: [{ url: "https://allenpgreenmd.com/images/me-and-amicus.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://allenpgreenmd.com/images/me-and-amicus.jpg"],
  },
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

export default function EvidencePage() {
  const publishedSlugs = getAllPosts().map((p) => p.slug)

  return (
    <main className="v2-page">
      <V2Header active="evidence" />

      <section className="v2-section v2-ev-intro">
        <p className="v2-kicker v2-ev-eyebrow">Last reviewed {longDate(latestReview())}</p>
        <h1 className="v2-h1 v2-ev-h1">The Longevity Evidence Scorecard</h1>
        <p className="v2-ev-lede">
          Every grade here answers one question:{" "}
          <em>does this improve human health outcomes once the harms are counted?</em> For a test,
          it asks whether acting on the result improves outcomes, not whether the test detects
          something.
        </p>
        <p className="v2-ev-sub">
          These are my grades, not a committee&apos;s. The evidence sets the range. I decide where in
          that range each thing sits. Where a guideline body has taken a formal position, it is
          printed next to mine. Harm can pull a grade down; safety never pushes one up. Every grade
          carries the date I last reviewed it.{" "}
          <Link href="/evidence/methodology" className="v2-link">How I assign grades</Link>.
        </p>
      </section>

      <section aria-label="Reference baseline" className="v2-section v2-section-flush">
        <div className="v2-baseline">
          <div className="v2-baseline-head">
            <span className="v2-kicker v2-kicker-sm v2-kicker-light">Reference baseline</span>
            <span className="v2-baseline-note">Not graded, because the question is settled</span>
          </div>
          <div className="v2-baseline-grid">
            {REFERENCE_BASELINE.map((item) => (
              <div key={item} className="v2-baseline-item">
                {item}
              </div>
            ))}
          </div>
          <p className="v2-baseline-foot">
            Nothing below this line has evidence approaching these four. That is the context every
            grade on this page should be read in.
          </p>
        </div>
      </section>

      <section aria-label="Grading scale" className="v2-section v2-section-flush">
        <div className="v2-scale">
          <p className="v2-kicker v2-kicker-sm v2-kicker-muted">The scale</p>
          <div className="v2-scale-grid">
            {GRADE_ORDER.map((g) => (
              <div key={g} className="v2-scale-item">
                <GradeBadge grade={g} />
                <span>
                  <strong>{GRADE_SCALE[g].label}.</strong> {GRADE_SCALE[g].definition}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Grades" className="v2-section v2-section-flush">
        <EvidenceIndex publishedSlugs={publishedSlugs} />
      </section>

      <div className="v2-band">
        <div className="v2-band-inner v2-band-inner-ev">
          <div className="v2-band-news">
            <p className="v2-kicker v2-kicker-sm v2-kicker-light">The newsletter</p>
            <h2 className="v2-band-h2 v2-band-h2-lg">Reference Range</h2>
            <p className="v2-band-text v2-band-text-lg">
              Grades change when the evidence changes. Subscribe and I will tell you which ones
              moved and why. Join and read Chapter 14 of Old Blood, New Life free.
            </p>
          </div>
          <div className="v2-band-formcol">
            <V2NewsletterForm source="evidence" tone="dark" label="Get Reference Range" />
          </div>
        </div>
      </div>

      <V2Footer />
    </main>
  )
}
