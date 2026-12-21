import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import Script from "next/script"
import { getAllPosts } from "@/lib/blog"
import { BOOK, BOOK_COVER } from "@/lib/book"
import { discoveryHref } from "@/lib/links"
import { FEATURED_PUBLICATIONS } from "@/content/publications"
import { BookBuyLink } from "@/components/book-buy-link"
import { getEntry } from "@/content/evidence/scorecard"
import { GradeBadge } from "@/components/evidence/scorecard-ui"
import { EvidenceTeaser } from "@/components/evidence/evidence-teaser"
import { V2NewsletterForm } from "@/components/v2/newsletter-form"

/*
 * Redesigned homepage (evidence-scorecard branch).
 *
 * To go back to the current homepage, restore this one file:
 *   git checkout main -- "app/(main)/page.tsx"
 * Every component the current homepage uses is still in components/.
 */

const HOME_TITLE = "Allen P. Green, MD | Longevity Evidence Checked"
const HOME_DESCRIPTION =
  "A Board-Certified Clinical Pathologist grades longevity therapies and tests on the human evidence: what works, what's early, and what's hype."

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "https://allenpgreenmd.com",
    siteName: "Allen P. Green, MD",
    images: [{ url: "https://allenpgreenmd.com/images/me-and-amicus.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["https://allenpgreenmd.com/images/me-and-amicus.jpg"],
  },
  alternates: {
    canonical: "https://allenpgreenmd.com",
  },
}

// Scheduled publishing: "Latest from the blog" lists the newest three posts, so
// this page needs the same revalidate window as the blog routes. See lib/blog.ts.
export const revalidate = 900

const CREDENTIALS = [
  "Board-Certified in Clinical Pathology",
  "500+ plasma exchanges supervised",
  "Trained at UT Southwestern",
  "8 peer-reviewed papers",
  "Co-author, Old Blood, New Life",
]

const START_HERE: { kicker: string; title: string; sub: string; href: string }[] = [
  {
    kicker: "Flagship essay",
    title: "500 plasma exchanges later: what the evidence actually supports",
    sub: "The honest account from inside the treatment room.",
    href: "/blog/500-plasma-exchanges-later",
  },
  {
    kicker: "Methodology",
    title: "How I assign grades",
    sub: "The scale, the four rules, and what an I means.",
    href: "/evidence/methodology",
  },
  {
    kicker: "Lab medicine",
    title: "Two clocks, one blood draw: a pathologist's audit of biological age tests",
    sub: "What these tests can tell you, and why they disagree.",
    href: "/blog/two-clocks-one-blood-draw",
  },
]

/** Plasma exchange cards. Grades are read from the scorecard, never typed here. */
const TPE_CARDS: { entryId: string; title: string; sub: string; href: string }[] = [
  {
    entryId: "plasma-exchange-asfa-category-i",
    title: "Autoimmune and neurologic disease",
    sub: "First-line treatment for TTP, Guillain-Barré and myasthenic crisis.",
    href: "/tpe-autoimmune",
  },
  {
    entryId: "plasma-exchange-alzheimers",
    title: "Alzheimer's disease",
    sub: "The AMBAR trial, the protocol, and how it compares with the approved drugs.",
    href: "/tpe-alzheimers",
  },
  {
    entryId: "plasma-exchange-longevity",
    title: "Longevity",
    sub: "Strong animal data, a first randomized trial, and what comes next.",
    href: "/tpe-longevity",
  },
  {
    entryId: "plasma-exchange-microplastics",
    title: "Environmental toxins",
    sub: "What plasma exchange removes, and what the studies show so far.",
    href: "/tpe-detox",
  },
]

// Same date format and no-image icon as the existing blog cards (components/blog-section.tsx).
function formatPostDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00")
  return d
    .toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    .toUpperCase()
}

function PostIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2v6a2 2 0 0 0 2 2h6" />
      <path d="M16 18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8l6 6v8z" />
      <path d="M9 13h6" /><path d="M9 17h3" />
    </svg>
  )
}

export default function Home() {
  // Start Here already features these posts, so the latest list skips them.
  const startHere = new Set(START_HERE.map((c) => c.href))
  const latest = getAllPosts()
    .filter((p) => !startHere.has(`/blog/${p.slug}`))
    .slice(0, 3)

  return (
    <main className="v2-page">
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

      {/* 2. Hero */}
      <section className="v2-hero">
        <div className="v2-hero-text">
          <p className="v2-kicker">Longevity medicine, evidence checked</p>
          <h1 className="v2-h1">
            What works in longevity medicine, what&apos;s early, and what&apos;s <em>hype</em>.
          </h1>
          <p className="v2-hero-lede">
            I&apos;m a physician Board-Certified in Clinical Pathology who has supervised over 500
            plasma exchanges. I like what this field gets right, and I read the methods section
            before I believe a headline. Longevity medicine deserves the same rigor as every other
            field of medicine.
          </p>
          <div className="v2-hero-form">
            <V2NewsletterForm
              source="home-hero"
              label="Get Reference Range, free once or twice a month"
            />
            <p className="v2-form-note">
              New essays, grade changes and what&apos;s worth knowing in longevity evidence. Join and
              read Chapter 14 of Old Blood, New Life free.
            </p>
          </div>
          <div className="v2-hero-call">
            <span>Considering plasma exchange?</span>
            <a
              href={discoveryHref("home-hero")}
              target="_blank"
              rel="noopener"
              className="v2-button-line"
            >
              Book a Discovery Call
            </a>
          </div>
        </div>
        <div className="v2-hero-photo">
          <Image
            src="/images/press/dr-green-headshot.jpg"
            alt="Dr. Allen P. Green, Board-Certified Clinical Pathologist"
            width={641}
            height={801}
            priority
            sizes="(max-width: 900px) 90vw, 440px"
          />
        </div>
      </section>

      {/* 3. Credentials strip */}
      <div className="v2-strip">
        <div className="v2-strip-inner">
          {CREDENTIALS.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>

      {/* 4. Scorecard teaser */}
      <EvidenceTeaser />

      {/* 5. Plasma exchange */}
      <section id="plasma-exchange" className="v2-section" aria-labelledby="v2-tpe-heading">
        <div className="v2-section-head">
          <h2 id="v2-tpe-heading" className="v2-h2">
            Plasma exchange
          </h2>
          <Link href="/tpe" className="v2-link">
            What is TPE?
          </Link>
        </div>
        <p className="v2-section-lede v2-start-lede">
          Therapeutic plasma exchange is my primary procedure and the subject of my book. It removes
          your plasma, along with the antibodies, inflammatory proteins and other factors it carries,
          and replaces it with albumin. I trained in it at UT Southwestern and practice at Global
          Apheresis alongside Dr. Dobri Kiprov.
        </p>
        <div className="v2-grid v2-grid-4">
          {TPE_CARDS.map((card) => {
            const entry = getEntry(card.entryId)
            return (
              <Link key={card.href} href={card.href} className="v2-card">
                {entry && <GradeBadge grade={entry.grade} />}
                <span className="v2-card-title v2-card-title-sm">{card.title}</span>
                <span className="v2-card-sub">{card.sub}</span>
              </Link>
            )
          })}
        </div>
        <p className="v2-tpe-cta">
          <a
            href={discoveryHref("home-tpe")}
            target="_blank"
            rel="noopener"
            className="v2-button v2-button-a"
          >
            Book a Discovery Call
          </a>
        </p>
      </section>

      {/* 6. Start here */}
      <section id="start" className="v2-section">
        <h2 className="v2-h2 v2-h2-tight">Start here</h2>
        <p className="v2-section-lede v2-start-lede">New here? These explain how I think.</p>
        <div className="v2-grid">
          {START_HERE.map((card) => {
            return (
              <Link key={card.title} href={card.href} className="v2-card">
                <span className="v2-kicker v2-kicker-sm">{card.kicker}</span>
                <span className="v2-card-title">{card.title}</span>
                <span className="v2-card-sub">{card.sub}</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 7. Latest from the blog */}
      <section id="blog" className="v2-section">
        <div className="v2-section-head v2-section-head-spaced">
          <h2 className="v2-h2">Latest from the blog</h2>
          <Link href="/blog" className="v2-link">
            All posts
          </Link>
        </div>
        <div className="v2-grid">
          {/* Card markup ported from components/blog-section.tsx; styled by the existing .blog-card CSS. */}
          {latest.map((post, i) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`blog-card reveal reveal-d${i + 1}`}
            >
              <div className="blog-card-img">
                {post.frontmatter.image ? (
                  <Image
                    src={post.frontmatter.image}
                    alt={post.frontmatter.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{
                      objectFit: "cover",
                      objectPosition: post.frontmatter.imagePosition || "center 20%",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                      height: "100%",
                      color: "var(--accent-light)",
                    }}
                  >
                    <PostIcon />
                  </div>
                )}
              </div>
              <div className="blog-card-body">
                <div className="blog-card-meta">
                  <span className="blog-card-date">{formatPostDate(post.frontmatter.date)}</span>
                  <span className="blog-card-readtime">{post.readTime} min read</span>
                </div>
                <h3>{post.frontmatter.title}</h3>
                <p>{post.frontmatter.excerpt}</p>
                <span className="blog-card-link">
                  Read More <span className="arrow">&rarr;</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 8. Peer-reviewed research */}
      <section id="research" className="v2-section">
        <div className="v2-section-head v2-section-head-research">
          <span className="v2-kicker v2-kicker-sm">Peer-reviewed research</span>
          <Link href="/research" className="v2-link">
            All 8 publications
          </Link>
        </div>
        {/* Card markup ported from components/research-preview.tsx; styled by the existing .pub-card CSS. */}
        <div className="pub-cards-grid">
          {FEATURED_PUBLICATIONS.map((p, i) => (
            <div key={p.link} className={`pub-card reveal reveal-d${i + 1}`}>
              <div className="pub-card-header">
                <span className="pub-card-type">{p.type}</span>
                <span className="pub-card-year">{p.year}</span>
              </div>
              <div className="pub-card-body">
                <h3 className="pub-card-title">{p.title}</h3>
                <p className="pub-card-authors">{p.authors}</p>
                <p className="pub-card-journal">{p.journal}</p>
                <p className="pub-card-desc">{p.desc}</p>
                {p.link !== "#" && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-card-link"
                  >
                    View Paper
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Book + newsletter band */}
      <section id="book" className="v2-band">
        <div className="v2-band-inner">
          <div className="v2-band-book">
            <Link href="/book" className="v2-band-cover">
              <Image
                src={BOOK_COVER.src}
                alt={BOOK_COVER.alt}
                width={BOOK_COVER.width}
                height={BOOK_COVER.height}
                sizes="180px"
              />
            </Link>
            <div className="v2-band-book-text">
              <span className="v2-kicker v2-kicker-sm v2-kicker-light">The book</span>
              <h2 className="v2-band-h2">{BOOK.title}</h2>
              <p className="v2-band-text">
                Co-written with Dobri Kiprov, MD. The science of plasma exchange and aging, for
                patients and physicians.
              </p>
              <BookBuyLink placement="home-v2-band" className="v2-button-outline">
                Buy the book
              </BookBuyLink>
              <Link href="/media-kit" className="v2-band-secondary">
                Press and podcast kit &rarr;
              </Link>
            </div>
          </div>
          <div className="v2-band-news">
            <h2 className="v2-band-h2 v2-band-h2-lg">Reference Range</h2>
            <p className="v2-band-text v2-band-text-lg">
              New essays, grade changes and what&apos;s worth knowing in longevity evidence, once or
              twice a month. Join and read Chapter 14 of Old Blood, New Life free.
            </p>
            <V2NewsletterForm source="home-band" tone="dark" />
          </div>
        </div>
      </section>

    </main>
  )
}
