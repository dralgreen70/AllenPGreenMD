import Image from "next/image"
import { getAllPosts } from "@/lib/blog"
import Link from "next/link"
import Script from "next/script"
import type { Metadata } from "next"
import { discoveryHref } from "@/lib/links"
import { V2Header } from "@/components/v2/site-header"
import { V2NewsletterBand } from "@/components/v2/newsletter-band"
import { V2Footer } from "@/components/v2/site-footer"

const BLOG_TITLE = "Reference Range: Longevity Evidence Checked"

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description:
    "Evidence-checked writing on longevity medicine, plasma exchange, and the methods sections most headlines skip.",
  openGraph: {
    title: BLOG_TITLE,
    description:
      "Evidence-checked writing on longevity medicine, plasma exchange, and the methods sections most headlines skip.",
    url: "https://allenpgreenmd.com/blog",
    siteName: "Allen P. Green, MD",
    images: [{ url: "https://allenpgreenmd.com/images/me-and-amicus.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: BLOG_TITLE,
    description:
      "Evidence-checked writing on longevity medicine, plasma exchange, and the methods sections most headlines skip.",
    images: ["https://allenpgreenmd.com/images/me-and-amicus.jpg"],
  },
  alternates: {
    canonical: "https://allenpgreenmd.com/blog",
  },
}

/**
 * Scheduled publishing: this page is prerendered, so without a revalidate
 * window a post dated in the future would stay hidden until the next deploy.
 * Fifteen minutes is the longest a newly due post waits to show up here.
 * The same export is on the post route, the sitemap and the home page, and a
 * daily deploy hook rebuilds the site as a backstop
 * (.github/workflows/scheduled-publish.yml). See lib/blog.ts.
 */
export const revalidate = 900

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00")
  return d
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    .toUpperCase()
}

/* ── YouTube video IDs from @globalapheresis ── */
const EXPLAINER_VIDEO_ID = "vUKDFCAfU4k"   // "What is Therapeutic Plasma Exchange? TPE Explained"
const TESTIMONIAL_VIDEO_ID = "w5zTw6I-u3U" // "75 & Stronger Than Ever — 3 Patients Share Their TPE Transformations"

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
    <V2Header active="blog" />
    {/* v2-chrome swaps the sitewide navbar, newsletter and footer for the v2 shell (globals.css). */}
    <main className="journal-page v2-chrome">
      <Script
        id="schema-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://allenpgreenmd.com"},{"@type":"ListItem","position":2,"name":"Reference Range","item":"https://allenpgreenmd.com/blog"}]}) }}
      />
      {/* ── 1. HERO ── */}
      <header className="tpe-hero" style={{ textAlign: "center" }}>
        <div className="tpe-hero-inner">
          <div
            className="section-label-line reveal"
            style={{ justifyContent: "center" }}
          >
            <span className="label-text">Essays &amp; Analysis</span>
          </div>
          <h1
            className="h-display reveal"
            style={{ textAlign: "center", maxWidth: "900px", margin: "0 auto" }}
          >
            Reference <span className="serif-italic accent-text">Range</span>
          </h1>
          <p
            className="tpe-hero-sub reveal"
            style={{ maxWidth: "720px", margin: "1.25rem auto 0" }}
          >
            Evidence-checked writing on longevity medicine, plasma exchange,
            and the methods sections most headlines skip.
          </p>
        </div>
      </header>

      {/* ── 2. FEATURED POSTS GRID ── */}
      <section className="site-section" style={{ paddingTop: "3rem" }}>
        <div className="site-container">
          <div className="section-header" style={{ marginBottom: "2rem" }}>
            <div className="section-header-text">
              <h2 className="h-lg reveal">
                Latest{" "}
                <span className="serif-italic accent-text">Posts</span>
              </h2>
            </div>
          </div>

          {posts.length === 0 ? (
            <p
              style={{
                textAlign: "center",
                color: "var(--text-muted)",
                fontStyle: "italic",
                padding: "3rem 0",
              }}
            >
              Posts coming soon.
            </p>
          ) : (
            <div
              className="blog-grid"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              }}
            >
              {posts.map((post, i) => (
                  <a
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className={`blog-card reveal reveal-d${(i % 3) + 1}`}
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
                          <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M14.5 2v6a2 2 0 0 0 2 2h6" />
                            <path d="M16 18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8l6 6v8z" />
                            <path d="M9 13h6" />
                            <path d="M9 17h3" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="blog-card-body">
                      <div className="blog-card-meta">
                        <span className="blog-card-date">
                          {formatDate(post.frontmatter.date)}
                        </span>
                        <span className="blog-card-readtime">
                          {post.readTime} min read
                        </span>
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
          )}
        </div>
      </section>

      {/* ── 3. FROM THE CLINIC — VIDEO SECTION ── */}
      <section className="site-section" style={{ background: "var(--bg-alt)" }}>
        <div className="site-container">
          <div className="section-header" style={{ marginBottom: "2rem" }}>
            <div className="section-header-text">
              <div className="section-label-line reveal">
                <span className="label-text">Video</span>
              </div>
              <h2 className="h-lg reveal">
                From the{" "}
                <span className="serif-italic accent-text">Clinic</span>
              </h2>
              <p className="section-subtitle reveal" style={{ maxWidth: "600px" }}>
                Video from Global Apheresis, where Dr. Green practices.
              </p>
            </div>
          </div>

          <div className="blog-video-grid reveal">
            <div className="blog-video-embed">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${EXPLAINER_VIDEO_ID}`}
                title="What is Therapeutic Plasma Exchange – Global Apheresis"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="blog-video-embed">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${TESTIMONIAL_VIDEO_ID}`}
                title="Patient Testimonial – Global Apheresis"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          <div
            className="reveal"
            style={{ textAlign: "center", marginTop: "2rem" }}
          >
            <a
              href="https://www.youtube.com/@globalapheresis"
              target="_blank"
              rel="noopener noreferrer"
              className="tpe-cta-btn"
              style={{ display: "inline-flex" }}
            >
              View More on YouTube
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
          </div>

          <p
            className="reveal"
            style={{
              textAlign: "center",
              marginTop: "1.5rem",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
            }}
          >
            Videos produced by Global Apheresis. Dr. Allen P. Green serves as
            Associate Medical Director.
          </p>
        </div>
      </section>

      {/* ── 4. CTA ── */}
      <section className="cta-section site-section">
        <div className="site-container" style={{ textAlign: "center" }}>
          <h2 className="h-lg reveal">
            Ready to learn if TPE is{" "}
            <span className="serif-italic accent-text">right for you?</span>
          </h2>
          <p
            className="body-lg reveal"
            style={{
              maxWidth: "600px",
              margin: "1rem auto 2rem",
              color: "var(--text-secondary)",
            }}
          >
            Schedule a complimentary discovery call with our clinical team to
            discuss your goals and whether therapeutic plasma exchange may be
            appropriate.
          </p>
          <div className="cta-actions reveal">
            <a
              href={discoveryHref("blog-index")}
              target="_blank"
              rel="noopener"
              className="btn btn-white"
            >
              Book a Discovery Call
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
            <Link href="/tpe" className="btn btn-accent">
              Learn About TPE
            </Link>
          </div>
        </div>
      </section>
    </main>
    <V2NewsletterBand source="blog" />
    <V2Footer />
    </>
  )
}
