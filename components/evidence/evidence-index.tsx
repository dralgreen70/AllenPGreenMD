"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  GRADE_ORDER,
  GRADE_SCALE,
  scorecard,
  type ScorecardEntry,
} from "@/content/evidence/scorecard"
import { EntryChips, RichText } from "@/components/evidence/scorecard-ui"

type Filter = "all" | "therapies" | "tests"

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "therapies", label: "Therapies & practices" },
  { key: "tests", label: "Tests & screening" },
]

function matches(entry: ScorecardEntry, filter: Filter) {
  if (filter === "all") return true
  if (filter === "tests") return entry.type === "Test"
  return entry.type === "Therapy" || entry.type === "Practice"
}

/**
 * The full scorecard, grouped by tier, with type filter pills. Each row is a
 * <details> keyed by the entry id, so /evidence#{id} lands on (and opens) it.
 * `publishedSlugs` keeps a row from linking to a scheduled post before its date.
 */
export function EvidenceIndex({ publishedSlugs }: { publishedSlugs: string[] }) {
  const [filter, setFilter] = useState<Filter>("all")
  const [openId, setOpenId] = useState<string | null>(null)

  // Open the row named in the URL hash, on load and on in-page hash changes.
  useEffect(() => {
    const sync = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!id || !scorecard.some((e) => e.id === id)) return
      setFilter("all")
      setOpenId(id)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center" }))
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  return (
    <div className="ev-index">
      <div className="ev-filters" role="group" aria-label="Filter the scorecard">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`ev-pill${filter === f.key ? " is-active" : ""}`}
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {GRADE_ORDER.map((grade) => {
        const rows = scorecard.filter((e) => e.grade === grade && matches(e, filter))
        if (rows.length === 0) return null
        const tier = GRADE_SCALE[grade]
        return (
          <section key={grade} className="ev-tier" aria-labelledby={`tier-${grade}`}>
            <header className="ev-tier-header" style={{ background: tier.color }} id={`tier-${grade}`}>
              <span className="ev-tier-letter">{grade}</span>
              <span className="ev-tier-label">{tier.label}</span>
              <span className="ev-tier-def">{tier.definition}</span>
            </header>
            <div className="ev-rows">
              {rows.map((entry) => (
                <details
                  key={entry.id}
                  id={entry.id}
                  className="ev-row-details"
                  open={openId === entry.id ? true : undefined}
                >
                  <summary className="ev-row">
                    <span className="v2-row-name">{entry.name}</span>
                    <span className="v2-row-verdict">{entry.verdict}</span>
                    <EntryChips entry={entry} />
                    <span className="ev-row-type">{entry.type}</span>
                  </summary>
                  <div className="ev-row-body">
                    <RichText text={entry.rationale} />
                    {entry.citation && <p className="ev-citation">{entry.citation}</p>}
                    {entry.previousGrade && entry.changedOn && (
                      <p className="ev-change">
                        Moved from {entry.previousGrade} to {entry.grade} on {entry.changedOn}
                        {entry.changeReason ? `. ${entry.changeReason}` : ""}
                      </p>
                    )}
                    {entry.postSlug && publishedSlugs.includes(entry.postSlug) && (
                      <p className="ev-postlink">
                        <Link href={`/blog/${entry.postSlug}`}>Read the full write-up</Link>
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
