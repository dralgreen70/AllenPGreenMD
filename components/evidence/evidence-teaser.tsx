import Link from "next/link"
import { getFeatured, summaryLine } from "@/content/evidence/scorecard"
import { EntryChips, GradeBadge } from "@/components/evidence/scorecard-ui"

/**
 * Homepage teaser. Shows every entry flagged `featured: true`, in data-file
 * order. To change how many rows appear, change the flags in
 * content/evidence/scorecard.ts; nothing here needs editing.
 */
export function EvidenceTeaser() {
  const rows = getFeatured()
  return (
    <section id="scorecard" className="v2-section v2-teaser" aria-labelledby="v2-teaser-heading">
      <div className="v2-section-head">
        <h2 id="v2-teaser-heading" className="v2-h2">
          The Longevity Evidence Scorecard
        </h2>
        <Link href="/evidence" className="v2-link">
          See all grades
        </Link>
      </div>
      <p className="v2-section-lede">
        The therapies, tests and practices longevity medicine sells, graded on one question: does it
        improve human health outcomes once the harms are counted?
      </p>
      <p className="v2-count">{summaryLine()}</p>
      <div className="v2-teaser-rows">
        {rows.map((entry) => (
          <Link key={entry.id} href={`/evidence#${entry.id}`} className="v2-teaser-row">
            <GradeBadge grade={entry.grade} size="lg" />
            <span className="v2-row-name">{entry.name}</span>
            <span className="v2-row-verdict">{entry.verdict}</span>
            <span className="v2-row-chips">
              <EntryChips entry={entry} />
            </span>
          </Link>
        ))}
      </div>
      <p className="v2-section-foot">
        <Link href="/evidence" className="v2-link">
          See all grades and how I score evidence
        </Link>
      </p>
    </section>
  )
}
