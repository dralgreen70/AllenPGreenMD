import fs from "fs"
import path from "path"

export type Pillar =
  | "alzheimers"
  | "longevity"
  | "autoimmune"
  | "detox"
  | "none"

const PILLARS: Pillar[] = [
  "alzheimers",
  "longevity",
  "autoimmune",
  "detox",
  "none",
]

function normalizePillar(value?: string): Pillar {
  return PILLARS.includes(value as Pillar) ? (value as Pillar) : "none"
}

export interface PostFrontmatter {
  title: string
  date: string
  updated?: string
  author: string
  excerpt: string
  description?: string
  metaTitle?: string
  ogTitle?: string
  /** Raster image for og:image and twitter:image when `image` is not suitable. */
  socialImage?: string
  image: string
  imagePosition?: string
  imageAlt?: string
  external?: boolean
  externalUrl?: string
  hideCta?: boolean
  ctaVariant?: string
  tags?: string
  keywords?: string
  schemaImages?: string
  citationName?: string
  citationAuthors?: string
  citationJournal?: string
  citationYear?: string
  citationUrl?: string
  pillar: Pillar
}

export function parseTags(tags?: string): string[] {
  if (!tags) return []
  return tags.split(",").map((t) => t.trim()).filter(Boolean)
}

export interface Post {
  slug: string
  frontmatter: PostFrontmatter
  content: string
  readTime: number
}

const postsDirectory = path.join(process.cwd(), "content/posts")

/**
 * Scheduled publishing.
 *
 * A post whose frontmatter `date` is in the future stays invisible until that
 * date arrives in PACIFIC time, which is the timezone every date on this site
 * is written and displayed in. The server runs in UTC, so comparing Date
 * objects would publish a post up to eight hours early.
 *
 * en-CA formats as YYYY-MM-DD, the same shape as the frontmatter value, so the
 * comparison is a plain string compare and there is no timezone arithmetic to
 * get wrong.
 *
 * Nothing re-reads the filesystem on its own, so the routes that list or render
 * posts also export `revalidate`. That is what makes a post go live on its date
 * without a commit. See app/(main)/blog/page.tsx.
 */
function pacificToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
}

export function isPublished(date: string): boolean {
  // A post with no date is a malformed file, not a scheduled one: show it
  // rather than hiding it silently.
  if (!date) return true
  return date.slice(0, 10) <= pacificToday()
}

function parseFrontmatter(fileContent: string): {
  frontmatter: PostFrontmatter
  content: string
} {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/
  const match = fileContent.match(frontmatterRegex)

  if (!match) {
    return {
      frontmatter: {
        title: "",
        date: "",
        author: "Dr. Allen P. Green",
        excerpt: "",
        image: "",
        pillar: "none",
      },
      content: fileContent,
    }
  }

  const frontmatterString = match[1]
  const content = match[2]

  const frontmatter: Record<string, string | boolean> = {}
  for (const line of frontmatterString.split("\n")) {
    const colonIndex = line.indexOf(":")
    if (colonIndex === -1) continue
    const key = line.slice(0, colonIndex).trim()
    let value: string | boolean = line.slice(colonIndex + 1).trim()
    // Remove surrounding quotes
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (value === "true") value = true
    if (value === "false") value = false
    frontmatter[key] = value
  }

  return {
    frontmatter: {
      title: (frontmatter.title as string) || "",
      date: (frontmatter.date as string) || "",
      updated: (frontmatter.updated as string) || "",
      author: (frontmatter.author as string) || "Dr. Allen P. Green",
      excerpt: (frontmatter.excerpt as string) || "",
      description: (frontmatter.description as string) || "",
      metaTitle: (frontmatter.metaTitle as string) || "",
      ogTitle: (frontmatter.ogTitle as string) || "",
      socialImage: (frontmatter.socialImage as string) || "",
      image: (frontmatter.image as string) || "",
      imagePosition: (frontmatter.imagePosition as string) || "",
      imageAlt: (frontmatter.imageAlt as string) || "",
      external: frontmatter.external === true,
      externalUrl: (frontmatter.externalUrl as string) || "",
      hideCta: frontmatter.hideCta === true,
      ctaVariant: (frontmatter.ctaVariant as string) || "",
      tags: (frontmatter.tags as string) || "",
      keywords: (frontmatter.keywords as string) || "",
      schemaImages: (frontmatter.schemaImages as string) || "",
      citationName: (frontmatter.citationName as string) || "",
      citationAuthors: (frontmatter.citationAuthors as string) || "",
      citationJournal: (frontmatter.citationJournal as string) || "",
      citationYear: (frontmatter.citationYear as string) || "",
      citationUrl: (frontmatter.citationUrl as string) || "",
      pillar: normalizePillar(frontmatter.pillar as string),
    },
    content,
  }
}

function calculateReadTime(content: string): number {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const posts = fileNames
    .filter((name) => name.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "")
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, "utf8")
      const { frontmatter, content } = parseFrontmatter(fileContents)
      const readTime = calculateReadTime(content)

      return { slug, frontmatter, content, readTime }
    })
    .filter((post) => isPublished(post.frontmatter.date))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    )

  return posts
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.md`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, "utf8")
  const { frontmatter, content } = parseFrontmatter(fileContents)
  const readTime = calculateReadTime(content)

  // A scheduled post is treated as not existing yet, so /blog/<slug> 404s
  // until its date. generateStaticParams never prerenders it, and the route's
  // dynamicParams + revalidate render it on the first request after the date.
  if (!isPublished(frontmatter.date)) {
    return null
  }

  return { slug, frontmatter, content, readTime }
}

export function getPostsByPillar(
  pillar: Pillar,
  options?: { limit?: number }
): Post[] {
  const posts = getAllPosts().filter((p) => p.frontmatter.pillar === pillar)
  return options?.limit ? posts.slice(0, options.limit) : posts
}

export function getRelatedPosts(currentSlug: string, count = 3): Post[] {
  const current = getPostBySlug(currentSlug)
  const currentPillar = current?.frontmatter.pillar ?? "none"

  const candidates = getAllPosts().filter(
    (p) => p.slug !== currentSlug && !p.frontmatter.external
  )

  const selected: Post[] = []

  // Topical siblings first: same pillar, date-sorted (inherited from getAllPosts).
  // "none" has no topical siblings by design and falls straight to the fallback.
  if (currentPillar !== "none") {
    for (const p of candidates) {
      if (p.frontmatter.pillar === currentPillar) selected.push(p)
    }
  }

  // Fill remaining slots from the newest other posts, skipping any already chosen,
  // so the block never renders short.
  if (selected.length < count) {
    const chosen = new Set(selected.map((p) => p.slug))
    for (const p of candidates) {
      if (selected.length >= count) break
      if (!chosen.has(p.slug)) selected.push(p)
    }
  }

  return selected.slice(0, count)
}

/**
 * Pull the book-callout marker out of a post.
 *
 * Authors write `<!--book-callout: one sentence about this post-->` on its own
 * line where the callout should appear, so position and copy live together in
 * the file they belong to.
 *
 * The split happens on the MARKDOWN, before rendering, because the rendered
 * post is injected as a single HTML string and a component cannot be placed
 * inside it. Each half is rendered independently, so markers must sit at a
 * blank-line boundary between blocks -- never inside a list or a table.
 */
export function splitBookCallout(content: string): {
  before: string
  note: string | null
  after: string
} {
  const marker = /\n?[ \t]*<!--\s*book-callout:\s*([\s\S]*?)\s*-->[ \t]*\n?/
  const match = content.match(marker)

  if (!match || match.index === undefined) {
    return { before: content, note: null, after: "" }
  }

  return {
    before: content.slice(0, match.index),
    note: match[1].trim(),
    after: content.slice(match.index + match[0].length),
  }
}

const TABLE_SEPARATOR = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/

function splitTableRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim())
}

/**
 * Render a GitHub-style pipe table block (header row, separator row, body
 * rows) as HTML. Returns null when the block is not a table. Cells arrive
 * with inline markdown (bold, links) already converted.
 */
function renderTable(block: string): string | null {
  const lines = block.split("\n").map((l) => l.trim())
  if (lines.length < 2) return null
  if (!lines.every((l) => l.startsWith("|"))) return null
  if (!TABLE_SEPARATOR.test(lines[1])) return null

  const align = splitTableRow(lines[1]).map((c) =>
    c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "right" : null
  )
  const cell = (tag: "th" | "td", text: string, i: number) => {
    const a = align[i]
    return `<${tag}${a ? ` style="text-align:${a}"` : ""}>${text}</${tag}>`
  }
  const head = splitTableRow(lines[0]).map((c, i) => cell("th", c, i)).join("")
  const body = lines
    .slice(2)
    .map((l) => `<tr>${splitTableRow(l).map((c, i) => cell("td", c, i)).join("")}</tr>`)
    .join("")

  return `<div class="post-table-wrapper"><table class="post-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`
}

// Simple markdown to HTML converter
export function markdownToHtml(markdown: string): string {
  let html = markdown

  // Headings
  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>")
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>")
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>")

  // Bold and italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>")

  // Links — internal links (starting with /) stay in same tab; external links open in new tab
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_match: string, text: string, url: string) => {
      if (url.startsWith("/")) {
        return `<a href="${url}">${text}</a>`
      }
      // Discovery Call links need the Referer header so Global Apheresis can
      // attribute the click to this site. See lib/links.ts. Every other
      // external link keeps noreferrer.
      const rel = url.includes("globalapheresis.com")
        ? "noopener"
        : "noopener noreferrer"
      return `<a href="${url}" target="_blank" rel="${rel}">${text}</a>`
    }
  )

  // Images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />')

  // Blockquotes
  html = html.replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>")

  // Unordered lists
  html = html.replace(
    /^[ \t]*[-*] (.+)$/gm,
    "<li>$1</li>"
  )
  html = html.replace(
    /(<li>.*<\/li>)(\n<li>.*<\/li>)*/g,
    (match) => `<ul>${match}</ul>`
  )

  // Ordered lists
  html = html.replace(
    /^\d+\. (.+)$/gm,
    "<li>$1</li>"
  )

  // Inline code
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>")

  // Code blocks
  html = html.replace(
    /```(\w+)?\n([\s\S]*?)```/g,
    '<pre><code class="language-$1">$2</code></pre>'
  )

  // Horizontal rule
  html = html.replace(/^---$/gm, "<hr />")

  // Paragraphs - wrap remaining lines
  html = html
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim()
      if (!trimmed) return ""
      const table = renderTable(trimmed)
      if (table) return table
      if (
        trimmed.startsWith("<h") ||
        trimmed.startsWith("<ul") ||
        trimmed.startsWith("<ol") ||
        trimmed.startsWith("<blockquote") ||
        trimmed.startsWith("<pre") ||
        trimmed.startsWith("<hr") ||
        trimmed.startsWith("<img") ||
        trimmed.startsWith("<div") ||
        trimmed.startsWith("<figure")
      ) {
        return trimmed
      }
      return `<p>${trimmed.replace(/\n/g, "<br />")}</p>`
    })
    .join("\n")

  return html
}
