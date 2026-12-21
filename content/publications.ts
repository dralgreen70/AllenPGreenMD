/**
 * Featured peer-reviewed publications. Single source of truth: the current
 * homepage's ResearchPreview and the redesigned homepage both read this array.
 * Do not copy these records anywhere else.
 */
export interface Publication {
  type: string
  year: string
  title: string
  authors: string
  journal: string
  desc: string
  link: string
}

export const FEATURED_PUBLICATIONS: Publication[] = [
  {
    type: "Editorial",
    year: "2026",
    title:
      "Therapeutic Apheresis in Transition: New Indications and the Emergence of Precision Apheresis",
    authors: "Green A, Kiprov D",
    journal: "Transfusion and Apheresis Science",
    desc: "Opening editorial for the guest-edited theme issue, framing the field's shift from non-selective plasma exchange toward precision apheresis.",
    link: "https://www.trasci.com/article/S1473-0502(26)00112-6/abstract",
  },
  {
    type: "Review Article",
    year: "2026",
    title:
      "Technological Advances in Selective Plasma Adsorption: The MTx.100 Column and the Emergence of Subtractive Precision Medicine",
    authors: "Kiprov DD, Green AP, Boyinapalli P",
    journal: "Transfusion and Apheresis Science",
    desc: "Reviews selective adsorption as a move beyond non-selective exchange — targeting pathogenic cytokines and protein-bound toxins while sparing immunoglobulins, coagulation factors, and albumin.",
    link: "https://www.trasci.com/article/S1473-0502(26)00116-3/abstract",
  },
  {
    type: "Journal Article",
    year: "2024",
    title:
      "Tailoring Caplacizumab Administration Using ADAMTS13 Activity for Immune-Mediated Thrombotic Thrombocytopenic Purpura",
    authors: "Yates SG, Hofmann SL, Ibrahim IF, Shen YMP, Green AP, Sarode R",
    journal: "Blood Vessels, Thrombosis & Hemostasis",
    desc: "Demonstrates a personalized approach to caplacizumab dosing guided by ADAMTS13 activity monitoring, optimizing treatment outcomes in iTTP.",
    link: "https://doi.org/10.1016/j.bvth.2024.100010",
  },
]
