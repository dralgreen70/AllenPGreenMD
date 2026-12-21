import Link from "next/link"
import {
  EPIGENETIC_CLOCK_USES,
  GRADE_SCALE,
  PLASMA_EXCHANGE_CARD_NOTES,
  PLASMA_EXCHANGE_INDICATIONS,
  formatReviewDate,
  getEntry,
  isEpigeneticClockEntry,
  isPlasmaExchangeEntry,
  type ScorecardEntry,
} from "@/content/evidence/scorecard"
import { EntryChips, GradeBadge } from "@/components/evidence/scorecard-ui"

/**
 * Evidence card at the top of a blog post whose slug is the postSlug of a
 * scorecard entry. Plasma exchange is graded per indication, so its posts get
 * the four-row indication table instead of a single letter. Epigenetic clocks are
 * graded by use, so their posts get the same table with both uses.
 */
export function EvidenceCard({ entry }: { entry: ScorecardEntry }) {
  const isPlasma = isPlasmaExchangeEntry(entry)
  const rows = isPlasma
    ? PLASMA_EXCHANGE_INDICATIONS
    : isEpigeneticClockEntry(entry)
      ? EPIGENETIC_CLOCK_USES
      : null
  return (
    <aside className="ev-card" aria-label="Evidence card">
      <div className="ev-card-head">
        <span className="ev-card-label">Evidence card</span>
        <span className="ev-card-date">Last reviewed {formatReviewDate(entry.lastReviewed)}</span>
      </div>

      {rows ? (
        <>
          <div className="ev-card-body">
            <table className="ev-card-table">
              <caption>
                {isPlasma
                  ? "Graded by indication. One letter for the whole procedure would be dishonest."
                  : "Graded by how the test is used. The method decides whether the number means anything."}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{isPlasma ? "Indication" : "How it is used"}</th>
                  <th scope="col" className="ev-card-gradecol">Grade</th>
                  <th scope="col">What that rests on</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ id, label, detail, restsOn }) => {
                  const row = getEntry(id)
                  if (!row) return null
                  return (
                    <tr key={id} className={isPlasma && row.id === entry.id ? "is-current" : undefined}>
                      <td className="ev-card-indication">
                        <Link href={`/evidence#${row.id}`}>{label}</Link>
                        {detail && <span className="ev-card-detail">{detail}</span>}
                        {row.guidelineChip && (
                          <span className="ev-chip ev-chip-guideline">{row.guidelineChip}</span>
                        )}
                      </td>
                      <td>
                        <GradeBadge grade={row.grade} size="lg" />
                      </td>
                      <td className="ev-card-restson">{restsOn}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {isPlasma && <div className="ev-card-notes">
            {PLASMA_EXCHANGE_CARD_NOTES.map((n) => (
              <div key={n.kicker}>
                <span className="ev-card-note-kicker">{n.kicker}</span>
                <span className="ev-card-note-title">{n.title}</span>
                <span className="ev-card-note-text">{n.text}</span>
              </div>
            ))}
          </div>}
        </>
      ) : (
        <div className="ev-card-body ev-card-single">
          <GradeBadge grade={entry.grade} size="lg" />
          <div>
            <p className="ev-card-grade">
              {entry.grade}: {GRADE_SCALE[entry.grade].label}
            </p>
            <p className="ev-card-verdict">{entry.verdict}</p>
            <EntryChips entry={entry} />
          </div>
        </div>
      )}

      <p className="ev-card-link">
        <Link href={`/evidence#${entry.id}`}>See this grade on the scorecard</Link>
        <Link href="/evidence/methodology">How I assign grades</Link>
      </p>
    </aside>
  )
}
