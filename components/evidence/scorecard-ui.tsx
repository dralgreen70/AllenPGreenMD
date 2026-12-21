import { Fragment } from "react"
import { GRADE_SCALE, type Grade, type ScorecardEntry } from "@/content/evidence/scorecard"

/** Square letter badge in the tier color. */
export function GradeBadge({ grade, size = "md" }: { grade: Grade; size?: "md" | "lg" }) {
  return (
    <span
      className={`ev-grade ev-grade-${size}`}
      style={{ background: GRADE_SCALE[grade].color }}
      aria-label={`Grade ${grade}: ${GRADE_SCALE[grade].label}`}
    >
      {grade}
    </span>
  )
}

/** Guideline chip and harm chip, in that order. Renders nothing when neither applies. */
export function EntryChips({ entry }: { entry: ScorecardEntry }) {
  if (!entry.guidelineChip && !entry.harm) return null
  return (
    <span className="ev-chips">
      {entry.guidelineChip && <span className="ev-chip ev-chip-guideline">{entry.guidelineChip}</span>}
      {entry.harm && <span className="ev-chip ev-chip-harm">Harm to weigh</span>}
    </span>
  )
}

/** Renders "**bold**" spans inside a line of text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

/** Rationale text: paragraphs split on blank lines, inline bold supported. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\n+/).map((para, i) => (
        <p key={i}>
          <Inline text={para} />
        </p>
      ))}
    </>
  )
}
