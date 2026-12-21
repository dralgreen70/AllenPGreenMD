import type { Metadata } from "next"
import Link from "next/link"
import { GRADE_ORDER, GRADE_SCALE } from "@/content/evidence/scorecard"
import { GradeBadge } from "@/components/evidence/scorecard-ui"
import { V2NewsletterBand } from "@/components/v2/newsletter-band"

const PAGE_URL = "https://allenpgreenmd.com/evidence/methodology"
const TITLE = "How I Grade the Evidence Scorecard | Dr. Green"
const OG_TITLE = "How I Grade the Evidence Scorecard | Dr. Green"
const DESCRIPTION =
  "The rubric behind the Longevity Evidence Scorecard: what each grade means, the four rules that assign them, and what would make me change one."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Allen P. Green, MD",
    type: "article",
    images: [{ url: "https://allenpgreenmd.com/images/me-and-amicus.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    images: ["https://allenpgreenmd.com/images/me-and-amicus.jpg"],
  },
}

export default function MethodologyPage() {
  return (
    <>
    <main className="post-page v2-page v2-method">
      <header className="post-hero">
        <div className="post-hero-inner">
          <p className="label-text ev-hero-eyebrow">
            <Link href="/evidence">The Longevity Evidence Scorecard</Link>
          </p>
          <h1 className="post-hero-title">How I Grade</h1>
          <p className="post-hero-excerpt">
            Every grade on the scorecard answers one question: does this improve human health
            outcomes once the harms are counted? Here is the scale and the rules that assign it.
          </p>
        </div>
      </header>

      <article className="post-content-wrapper">
        <div className="post-content">
          <p>
            <strong>In short:</strong> Every grade answers one question. Does this improve human
            health outcomes once the harms are counted? The evidence sets the range. I decide where
            in that range each thing sits. Where a guideline body has taken a formal position, it is
            printed next to mine.
          </p>

          <h2>The question the grade answers</h2>
          <p>Most evidence summaries grade the literature. I am grading the decision.</p>
          <p>
            For a therapy, the question is whether it improves human health outcomes. For a test, the
            question is whether <strong>acting on the result</strong> improves outcomes, not whether
            the test detects something real. A test can measure a genuine thing, reliably and
            cheaply, and still change nothing you would do about it. That is not a good test. That is
            an expensive fact.
          </p>
          <p>
            That distinction does most of the work here. It is why a blood test that finds real
            cancers can sit at C, and why a scan that can send one
            person in three for more workup sits
            at D.
          </p>

          <h2>The scale</h2>
          <dl className="ev-method-scale">
            {GRADE_ORDER.map((g) => (
              <div key={g} className="ev-legend-item">
                <dt>
                  <GradeBadge grade={g} />
                </dt>
                <dd>
                  <strong>{GRADE_SCALE[g].label}.</strong> {GRADE_SCALE[g].definition}
                </dd>
              </div>
            ))}
          </dl>
          <p>
            Price is not part of the grade. A cheap thing that does not work is still a D, and an
            expensive thing with real data still earns its letter.
          </p>

          <h2>Four rules</h2>
          <p>Each came out of a specific disagreement about a specific entry.</p>
          <p>
            <strong>
              1. For a test, B requires either a management trial, or a causal risk marker that moves
              patients onto an intervention that itself has outcome evidence.
            </strong>{" "}
            Strong prognostic data alone is a C. Knowing someone's risk more precisely is not the same
            as improving their outcome.
          </p>
          <p>
            <strong>2. Harm pulls a grade down. Safety never pushes one up.</strong> A harmless thing
            that does not work is still a D. Without this, the scorecard stops measuring whether
            something works and starts measuring whether it is benign. Whole-body MRI detects real
            cancer. It is a D because the downstream harm swamps the benefit.
          </p>
          <p>
            <strong>3. C requires independently replicated animal data or human surrogate data.</strong>{" "}
            One laboratory's rodent work is an I. Rapamycin has multi-site mammalian lifespan data and
            decades of human pharmacology. A peptide with promising results from a single research
            group does not clear that bar, however interesting the mechanism.
          </p>
          <p>
            <strong>4. Grades follow the indication, not the modality.</strong> One letter for a whole
            procedure would be dishonest. Plasma exchange is an A for the diseases where it is
            standard of care and a C for longevity. Testosterone is an A for diagnosed hypogonadism
            and a C for men with normal levels. Where the industry sells a different indication than
            the one with the evidence, both get a row. The same goes for how a test is used: an
            epigenetic clock run once before and once after is a D, and repeated draws read as a trend
            are a C.
          </p>

          <h2>Where my judgment enters</h2>
          <p>
            Where the evidence settles the question, the evidence decides. Where it does not, I say
            which way I lean and why.
          </p>
          <p>
            Any rubric involves judgment at the boundaries: what counts as meaningful benefit, how
            hard to discount an industry-funded trial, whether a surrogate endpoint is acceptable for
            a particular claim. So these are my grades. Sometimes I am more skeptical than the
            regulator. Sometimes I am more optimistic than the guideline. Both positions are printed,
            and you can decide which of us you find more convincing.
          </p>

          <h2>The harm flag</h2>
          <p>
            Entries carry a harm flag where harm is part of the decision rather than a footnote: an
            invasive procedure, an unregulated product, a cascade of downstream testing.
          </p>

          <h2>What would move a grade</h2>
          <p>Where the evidence is still moving, the entry states what would change the grade.</p>
          <p>
            Grades carry the date I last reviewed them. When one moves, it is flagged on the scorecard
            and explained in the newsletter. A grade that never moves is a grade nobody is
            maintaining.
          </p>

          <h2>My conflicts</h2>
          <p>
            I am a Board-Certified Clinical Pathologist and Associate Medical Director at Global
            Apheresis, where I perform therapeutic plasma exchange. It is graded here on the same
            rubric as everything else.
          </p>
          <p>
            Aside from my clinical role at Global Apheresis and royalties from Old Blood, New Life, I
            have no financial relationship with any company, clinic, or manufacturer whose product is
            graded here.
          </p>

          <h2>One more thing</h2>
          <p>
            A grade is not medical advice and not a prescription. If you are weighing one of these for
            yourself, it is a starting point for a conversation with a physician who knows your
            history.
          </p>

          <p>
            <Link href="/evidence">See every grade on the scorecard</Link>
          </p>
        </div>
      </article>
    </main>
    <V2NewsletterBand source="methodology" />
    </>
  )
}
