import Link from "next/link"
import { FEATURED_PUBLICATIONS } from "@/content/publications"

export function ResearchPreview() {
  return (
    <section className="publications-section site-section" id="research">
      <div className="site-container">
        <div className="section-header">
          <div className="section-header-text">
            <div className="section-label-line reveal">
              <span className="label-text">Published Research</span>
            </div>
            <h2 className="h-lg reveal">
              Research &{" "}
              <span className="serif-italic accent-text">Publications</span>
            </h2>
            <p className="section-subtitle reveal" style={{ maxWidth: "680px" }}>
              Peer-reviewed contributions spanning hematology, apheresis
              medicine, and transfusion science.
            </p>
          </div>
        </div>
        <div className="pub-cards-grid">
          {FEATURED_PUBLICATIONS.map((p, i) => (
            <div key={i} className={`pub-card reveal reveal-d${i + 1}`}>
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
        <div className="reveal" style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link href="/research" className="view-all-link">
            View All Publications&nbsp;<span className="arrow">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
