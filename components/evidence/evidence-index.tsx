"use client"

import { Fragment, useEffect, useState } from "react"
import Link from "next/link"
import {
  GRADE_ORDER,
  GRADE_SCALE,
  isPlasmaExchangeEntry,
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
 * The full scorecard, grouped by tier, with type filter pills.
 *
 * Every tier header and row sits in ONE CSS grid (rows are subgrids), so the
 * name, verdict, chip and type columns line up on the same tracks across the
 * whole page. Rows expand in place; /evidence#{id} lands on and opens a row.
 * `publishedSlugs` keeps a row from linking to a scheduled post before its date.
 */
export function EvidenceIndex({ publishedSlugs }: { publishedSlugs: string[] }) {
  const [filter, setFilter] = useState<Filter>("all")
  const [open, setOpen] = useState<Set<string>>(new Set())

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  // Open the row named in the URL hash, on load and on in-page hash changes.
  useEffect(() => {
    const sync = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!id || !scorecard.some((e) => e.id === id)) return
      setFilter("all")
      setOpen((prev) => new Set(prev).add(id))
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

      <div className="ev-grid">
        {GRADE_ORDER.map((grade) => {
          const rows = scorecard.filter((e) => e.grade === grade && matches(e, filter))
          if (rows.length === 0) return null
          const tier = GRADE_SCALE[grade]
          return (
            <Fragment key={grade}>
              <h2 className="ev-tier-header" style={{ background: tier.color }} id={`tier-${grade}`}>
                <span className="ev-tier-letter">{grade}</span>
                <span className="ev-tier-label">{tier.label}</span>
                <span className="ev-tier-def">{tier.definition}</span>
              </h2>
              {rows.map((entry, i) => {
                const isOpen = open.has(entry.id)
                const bodyId = `${entry.id}-detail`
                return (
                  <div
                    key={entry.id}
                    id={entry.id}
                    className={`ev-entry${isOpen ? " is-open" : ""}${i === rows.length - 1 ? " is-last" : ""}`}
                  >
                    <div className="ev-row" onClick={() => toggle(entry.id)}>
                      <span className="v2-row-name">
                        <button
                          type="button"
                          className="ev-row-toggle"
                          aria-expanded={isOpen}
                          aria-controls={bodyId}
                          onClick={(e) => {
                            e.stopPropagation()
                            toggle(entry.id)
                          }}
                        >
                          {entry.name}
                        </button>
                      </span>
                      <span className="v2-row-verdict">{entry.verdict}</span>
                      <span className="v2-row-chips">
                        <EntryChips entry={entry} />
                      </span>
                      <span className="ev-row-type">{entry.type}</span>
                      <span className="ev-row-chevron" aria-hidden="true">
                        <svg viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 1.5l5 5 5-5" />
                        </svg>
                      </span>
                    </div>
                    {/* Always rendered so the reasoning is in the page HTML; hidden until opened. */}
                    <div className="ev-row-body" id={bodyId} hidden={!isOpen}>
                        <RichText text={entry.rationale} />
                        {entry.citation && <p className="ev-citation">{entry.citation}</p>}
                        {entry.previousGrade && entry.changedOn && (
                          <p className="ev-change">
                            Moved from {entry.previousGrade} to {entry.grade} on {entry.changedOn}
                            {entry.changeReason ? `. ${entry.changeReason}` : ""}
                          </p>
                        )}
                        {entry.pageHref && (
                          <p className="ev-postlink">
                            <Link href={entry.pageHref}>Read the full write-up</Link>
                          </p>
                        )}
                        {entry.postSlug && publishedSlugs.includes(entry.postSlug) && (
                          <p className="ev-postlink">
                            <Link href={`/blog/${entry.postSlug}`}>
                              {entry.pageHref ? "Read the blog post" : "Read the full write-up"}
                            </Link>
                          </p>
                        )}
                        {isPlasmaExchangeEntry(entry) && (
                          <p className="ev-postlink">
                            <Link href="/tpe">How the procedure works</Link>
                          </p>
                        )}
                    </div>
                  </div>
                )
              })}
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}
