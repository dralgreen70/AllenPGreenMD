import { notFound } from "next/navigation"
import Image from "next/image"
import { getAllPosts, getPostBySlug, getRelatedPosts, markdownToHtml, parseTags, splitBookCallout } from "@/lib/blog"
import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"
import { NewsletterInline } from "@/components/newsletter-inline"
import { V2Header } from "@/components/v2/site-header"
import { V2NewsletterBand } from "@/components/v2/newsletter-band"
import { V2Footer } from "@/components/v2/site-footer"
import { BookCallout } from "@/components/book-callout"
import { affiliateHref, discoveryHref } from "@/lib/links"
import { EvidenceCard } from "@/components/evidence/evidence-card"
import { getEntryByPostSlug } from "@/content/evidence/scorecard"

/**
 * Scheduled publishing. generateStaticParams below only returns published
 * slugs, so a future-dated post is never prerendered. dynamicParams (true by
 * default, explicit here because the whole scheme depends on it) lets the
 * unknown slug render on request: before its date getPostBySlug returns null
 * and the route 404s, after its date it renders. revalidate keeps that result
 * from being cached past the window. See lib/blog.ts.
 */
export const revalidate = 900
export const dynamicParams = true

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: "Post Not Found" }

  const defaultImage = "https://allenpgreenmd.com/images/me-and-amicus.jpg"
  const pageTitle = `${post.frontmatter.metaTitle || post.frontmatter.title} | Dr. Green`
  const ogTitle = post.frontmatter.ogTitle || `${post.frontmatter.title} | Dr. Allen Green MD`
  const metaDescription = post.frontmatter.description || post.frontmatter.excerpt
  const pageUrl = `https://allenpgreenmd.com/blog/${slug}`
  const sharePath = post.frontmatter.socialImage || post.frontmatter.image
  const imageUrl = sharePath
    ? `https://allenpgreenmd.com${sharePath}`
    : defaultImage

  return {
    title: pageTitle,
    description: metaDescription,
    openGraph: {
      title: ogTitle,
      description: metaDescription,
      type: "article",
      url: pageUrl,
      siteName: "Allen P. Green, MD",
      publishedTime: `${post.frontmatter.date}T00:00:00-08:00`,
      authors: ["Allen P. Green, MD"],
      images: [{ url: imageUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: metaDescription,
      images: [imageUrl],
    },
    alternates: {
      canonical: `https://allenpgreenmd.com/blog/${slug}`,
    },
  }
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00")
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function formatUpdatedLabel(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00")
  const month = d.toLocaleDateString("en-US", { month: "long" })
  const year = d.getFullYear()
  return `Updated ${month} ${year}`
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  // Split the markdown on the book-callout marker first, so the callout can be
  // rendered as a component between the two halves. Posts without a marker come
  // back with the whole body in `before` and behave exactly as they did.
  const { before, note: bookNote, after } = splitBookCallout(post.content)

  // Scorecard entries that point at this post get an evidence card above the body.
  const evidenceEntry = getEntryByPostSlug(slug)

  // Split references out of the post body so they can be rendered separately
  const splitReferences = (html: string) => {
    const parts = html.split(/<h2>References<\/h2>/)
    return { body: parts[0], references: parts.length > 1 ? parts[1] : "" }
  }
  const beforeParts = splitReferences(markdownToHtml(before))
  const afterParts = splitReferences(after ? markdownToHtml(after) : "")
  const htmlContent = beforeParts.body
  const afterHtmlContent = afterParts.body
  const referencesHtml = beforeParts.references || afterParts.references

  const relatedPosts = getRelatedPosts(slug, 3)

  const shareUrl = `https://allenpgreenmd.com/blog/${slug}`
  const shareTitle = encodeURIComponent(post.frontmatter.title)
  const shareText = encodeURIComponent(post.frontmatter.excerpt)

  // Build the schema image value: the hero plus any additional figures listed in
  // frontmatter.schemaImages (comma-separated). Single image collapses to a string.
  const toAbsolute = (p: string) =>
    p.startsWith("http") ? p : `https://allenpgreenmd.com${p.trim()}`
  const extraSchemaImages = (post.frontmatter.schemaImages || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map(toAbsolute)
  const schemaPrimary = post.frontmatter.socialImage || post.frontmatter.image
  const schemaPrimaryUrl = schemaPrimary ? toAbsolute(schemaPrimary) : ""
  const schemaImages = [
    ...(schemaPrimaryUrl ? [schemaPrimaryUrl] : []),
    ...extraSchemaImages.filter((url) => url !== schemaPrimaryUrl),
  ]
  const keywordList = parseTags(post.frontmatter.keywords)
  const citation = post.frontmatter.citationName
    ? {
        "@type": "ScholarlyArticle",
        name: post.frontmatter.citationName,
        ...(post.frontmatter.citationAuthors && { author: post.frontmatter.citationAuthors }),
        ...(post.frontmatter.citationJournal && {
          isPartOf: { "@type": "Periodical", name: post.frontmatter.citationJournal },
        }),
        ...(post.frontmatter.citationYear && { datePublished: post.frontmatter.citationYear }),
        ...(post.frontmatter.citationUrl && { sameAs: post.frontmatter.citationUrl }),
      }
    : null

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    datePublished: `${post.frontmatter.date}T00:00:00-08:00`,
    dateModified: `${post.frontmatter.updated || post.frontmatter.date}T00:00:00-08:00`,
    url: `https://allenpgreenmd.com/blog/${slug}`,
    ...(schemaImages.length > 0 && {
      image: schemaImages.length === 1 ? schemaImages[0] : schemaImages,
    }),
    ...(keywordList.length > 0 && { keywords: keywordList }),
    ...(citation && { citation }),
    author: {
      "@type": "Person",
      "@id": "https://allenpgreenmd.com/#physician",
      name: "Allen P. Green, M.D.",
      url: "https://allenpgreenmd.com/about",
    },
    publisher: {
      "@type": "Person",
      name: "Allen P. Green, M.D.",
    },
    mainEntityOfPage: `https://allenpgreenmd.com/blog/${slug}`,
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://allenpgreenmd.com" },
      { "@type": "ListItem", position: 2, name: "Reference Range", item: "https://allenpgreenmd.com/blog" },
      { "@type": "ListItem", position: 3, name: post.frontmatter.title, item: `https://allenpgreenmd.com/blog/${slug}` },
    ],
  }

  const faqSchema = slug === "joe-rogan-plasmapheresis" ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is plasmapheresis the same as dialysis?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Dialysis filters small waste molecules across a membrane because the kidneys can no longer do that job. Therapeutic plasma exchange separates blood into cells and plasma, discards the plasma, and replaces it with 5% human albumin. They target different molecules using different mechanisms.",
        },
      },
      {
        "@type": "Question",
        name: "Don't your liver and kidneys already filter your blood?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Your liver and kidneys handle specific categories of waste effectively, but they cannot clear autoantibodies, remove inflammatory cytokines that are part of normal signaling, eliminate albumin-bound synthetic chemicals like PFAS, or address the broader shift in plasma composition linked to biological aging. TPE removes and replaces the plasma itself.",
        },
      },
      {
        "@type": "Question",
        name: "Is plasmapheresis the same as donating plasma?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The separation step is similar, but plasma donation collects a small volume of plasma for manufacturing and returns cells with saline. Therapeutic plasma exchange removes a full plasma volume and replaces it with 5% human albumin, which is one of the most potent antioxidants and anti-inflammatory compounds in the body.",
        },
      },
      {
        "@type": "Question",
        name: "Is plasmapheresis safe?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, when performed by an experienced team in an appropriate clinical setting with physician oversight. TPE has been used in clinical medicine for decades with over 100 recognized indications from the American Society for Apheresis. Safety depends on proper vascular access, anticoagulation management, appropriate replacement fluids, and clinical judgment.",
        },
      },
      {
        "@type": "Question",
        name: "What does plasmapheresis cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A single TPE procedure ranges from approximately $5,000 to $17,500 depending on where in the country you look. TPE for longevity, cognitive optimization, and detoxification is typically not covered by insurance. Most patients will need a series of treatments, so total cost depends on the protocol recommended for your situation.",
        },
      },
    ],
  } : slug === "does-insurance-cover-plasma-exchange" ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is TPE covered by insurance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Often yes for established (Category I and II) medical indications when documented as medically necessary, case by case for Category III, and generally no for elective or longevity use.",
        },
      },
      {
        "@type": "Question",
        name: "How many sessions will insurance cover?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "That depends on your diagnosis, your physician's documentation, and your specific plan. Coverage is tied to medical necessity rather than a fixed number.",
        },
      },
      {
        "@type": "Question",
        name: "What if my center does not take insurance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most outpatient centers are cash-pay. You pay up front, receive a superbill, and submit it to your insurer for possible reimbursement.",
        },
      },
      {
        "@type": "Question",
        name: "Does insurance cover plasma exchange for longevity or anti-aging?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Elective and wellness use is not considered medically necessary and is paid out of pocket.",
        },
      },
      {
        "@type": "Question",
        name: "Can a denial be appealed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, and it often should be. First denials are common, and a documented appeal with a medical necessity letter frequently succeeds or results in partial payment.",
        },
      },
    ],
  } : null

  return (
    <>
    <V2Header active="blog" />
    {/* v2-chrome swaps the sitewide navbar, newsletter and footer for the v2 shell (globals.css). */}
    <main className="post-page v2-chrome">
      <Script
        id={`schema-article-${slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id={`schema-breadcrumb-${slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <Script
          id={`schema-faq-${slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {/* Hero Image */}
      {post.frontmatter.image && (
        <div className="post-hero-image">
          <Image
            src={post.frontmatter.image}
            alt={
              post.frontmatter.imageAlt
                ? post.frontmatter.imageAlt
                : slug === "goop-plasma-exchange"
                ? "Treatment room at Global Apheresis, Mill Valley, California -- apheresis chair and machine with waterfront views of Marin."
                : slug === "tpe-for-healthcare-providers"
                ? "Spectra Optia apheresis machine and treatment chair at Global Apheresis in Mill Valley, California"
                : slug === "tpe-revolutionizing-health-longevity"
                ? "The Global Apheresis clinic in Mill Valley, California, where Dr. Allen P. Green performs therapeutic plasma exchange"
                : slug === "how-much-does-plasmapheresis-cost"
                ? "Treatment room at Global Apheresis clinic in Mill Valley, California, with apheresis equipment and patient chair"
                : post.frontmatter.title
            }
            width={1200}
            height={630}
            priority
            sizes="100vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              ...(post.frontmatter.imagePosition ? { objectPosition: post.frontmatter.imagePosition } : {}),
            }}
          />
        </div>
      )}

      {/* Hero */}
      <header className="post-hero" style={post.frontmatter.image ? { paddingTop: "3rem" } : undefined}>
        <div className="post-hero-inner">
          <div className="post-hero-meta">
            <span className="post-hero-date">{formatDate(post.frontmatter.date)}</span>
            <span className="post-hero-divider">|</span>
            <span className="post-hero-readtime">{post.readTime} min read</span>
            {post.frontmatter.updated && (
              <>
                <span className="post-hero-divider">|</span>
                <span className="post-hero-updated">{formatUpdatedLabel(post.frontmatter.updated)}</span>
              </>
            )}
          </div>
          <h1 className="post-hero-title">{post.frontmatter.title}</h1>
          <p className="post-hero-excerpt">{post.frontmatter.excerpt}</p>
          <div className="post-hero-author">
            <div className="post-hero-author-avatar">AG</div>
            <div>
              <div className="post-hero-author-name">{post.frontmatter.author}</div>
              <div className="post-hero-author-role">Associate Medical Director, Global Apheresis</div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <article className="post-content-wrapper">
        {evidenceEntry && <EvidenceCard entry={evidenceEntry} />}
        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
        {bookNote && (
          <BookCallout note={bookNote} placement={`post-${slug}`} />
        )}
        {afterHtmlContent && (
          <div
            className="post-content"
            dangerouslySetInnerHTML={{ __html: afterHtmlContent }}
          />
        )}
      </article>

      {/* 1. References (collapsible, if present) */}
      {referencesHtml && (
        <section className="post-references-section">
          <div className="post-references-inner">
            <details className="post-references-details">
              <summary>References &#9662;</summary>
              <div dangerouslySetInnerHTML={{ __html: referencesHtml }} />
            </details>
          </div>
        </section>
      )}

      {/* 2. Share */}
      <section className="post-share-section">
        <div className="post-share-inner">
          <h3 className="post-share-heading">Share this article</h3>
          <div className="post-share-buttons">
            <a
              href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="post-share-btn"
              aria-label="Share on Twitter"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Twitter / X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="post-share-btn"
              aria-label="Share on LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a
              href={`mailto:?subject=${shareTitle}&body=${shareText}%0A%0A${shareUrl}`}
              className="post-share-btn"
              aria-label="Share via Email"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Email
            </a>
          </div>
        </div>
      </section>

      {/* 3. CTA */}
      {!post.frontmatter.hideCta && (
      <section className="post-cta-section">
        <div className="post-cta-inner">
          {post.frontmatter.ctaVariant === "provider" ? (
            <>
              <h3 className="post-cta-heading">Considering TPE for your practice?</h3>
              <p className="post-cta-text">
                Start with the provider guide for the full cost and staffing
                picture, or go straight to a physician-to-physician call with
                Global Apheresis about the affiliate partnership.
              </p>
              <a
                href={affiliateHref("post-provider-cta")}
                target="_blank"
                rel="noopener"
                className="btn btn-primary"
              >
                Schedule a Physician Call
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </>
          ) : (
            <>
              <h3 className="post-cta-heading">Have questions about TPE?</h3>
              <p className="post-cta-text">
                Schedule a complimentary discovery call to discuss your goals and
                whether therapeutic plasma exchange may be appropriate for you.
              </p>
              <a
                href={discoveryHref(`post-${slug}`)}
                target="_blank"
                rel="noopener"
                className="btn btn-primary"
              >
                Schedule a Discovery Call
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </>
          )}
        </div>
      </section>
      )}

      {/* 3.5. Newsletter */}
      <NewsletterInline slug={slug} tags={post.frontmatter.tags} />

      {/* 4. Author Bio */}
      <section className="post-author-bio">
        <div className="post-author-bio-inner">
          <div className="post-author-bio-avatar">AG</div>
          <div className="post-author-bio-text">
            <h3>About Dr. Allen P. Green</h3>
            <p>
              Dr. Allen P. Green is a Board-Certified Clinical Pathologist
              specializing in therapeutic plasma exchange for longevity,
              Alzheimer&rsquo;s disease, autoimmune conditions, and environmental
              detoxification. Trained at UT Southwestern Medical Center under
              Dr. Ravi Sarode, Dr. Green has supervised over 500 TPE procedures
              and has published multiple peer-reviewed papers in apheresis and
              transfusion medicine. He serves as Associate Medical Director at
              Global Apheresis in Mill Valley, California.
            </p>
            <div className="post-author-bio-links">
              <Link href="/about">
                Learn More About Dr. Green <span className="arrow">&rarr;</span>
              </Link>
              <Link href="/research">
                View Research <span className="arrow">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="post-related">
          <div className="post-related-inner">
            <h3 className="post-related-heading">More from Reference Range</h3>
            <div className="post-related-grid">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="post-related-card"
                >
                  <span className="post-related-date">
                    {formatDate(rp.frontmatter.date)}
                  </span>
                  <h4>{rp.frontmatter.title}</h4>
                  <p>{rp.frontmatter.excerpt}</p>
                  <span className="post-related-link">
                    Read More <span className="arrow">&rarr;</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Back to the blog index */}
      <div className="post-footer">
        <Link href="/blog" className="btn btn-outline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Reference Range
        </Link>
      </div>
    </main>
    <V2NewsletterBand source={`post-${slug}`} />
    <V2Footer />
    </>
  )
}
