/**
 * The Longevity Evidence Scorecard. Single source of truth.
 *
 * Every grade on the site is read from this file: the /evidence index, the
 * homepage teaser, and the evidence card at the top of linked blog posts.
 * Nothing else stores a grade. To change what the homepage shows, change the
 * `featured` flags here; the component needs no edit.
 *
 * Rationale paragraphs are separated by a blank line ("\n\n"). Inline
 * **bold** is rendered as <strong>.
 */

export type Grade = "A" | "B" | "C" | "D" | "I"
export type EntryType = "Therapy" | "Test" | "Practice"

export interface ScorecardEntry {
  id: string // kebab-case, stable, used as anchor
  name: string
  grade: Grade
  type: EntryType
  verdict: string // the one-line summary shown on the index row
  rationale: string // 3-4 sentences
  citation?: string // omit entirely when absent; never render a placeholder
  guidelineChip?: string // e.g. 'ASFA I', 'ACC/AHA: Class I'
  harm?: boolean // renders the "Harm to weigh" chip
  postSlug?: string // existing blog post
  // An existing site route, for entries whose write-up is a page rather than a blog
  // post. Independent of postSlug: an entry may carry both, and postSlug still drives
  // the evidence card on that blog post.
  pageHref?: string
  featured?: boolean // appears in the homepage teaser
  lastReviewed: string // ISO date
  previousGrade?: Grade // set when a grade changes
  changedOn?: string // ISO date of the change
  changeReason?: string // one sentence
}

export const GRADE_ORDER: Grade[] = ["A", "B", "C", "D", "I"]

export const GRADE_SCALE: Record<Grade, { label: string; definition: string; color: string }> = {
  A: {
    label: "Established",
    definition: "Strong human evidence of net benefit in its defined use.",
    color: "#065f73",
  },
  B: {
    label: "Credible signal",
    definition:
      "Meaningful net benefit shown or strongly supported. Replication or longer-term outcome data still pending.",
    color: "#0e7490",
  },
  C: {
    label: "Early",
    definition: "Biology, animal data or surrogate markers only. Net benefit in humans unproven.",
    color: "#8a6d3b",
  },
  D: {
    label: "Unlikely to help",
    definition:
      "Human data is negative, the premise does not hold up, or harm outweighs the benefit.",
    color: "#a05a2c",
  },
  I: {
    label: "Insufficient",
    definition: "Too little human data to make a responsible call either way.",
    color: "#555555",
  },
}

/** Ungraded on purpose: these sit outside the scale. */
export const REFERENCE_BASELINE = [
  "Sleep, 7 to 9 hours",
  "Resistance and aerobic exercise",
  "Not smoking",
  "Blood pressure control",
]

const REVIEWED = "2026-12-21"

export const scorecard: ScorecardEntry[] = [
  // ───────────────────────── A: Established ─────────────────────────
  {
    id: "plasma-exchange-asfa-category-i",
    name: "Plasma exchange for TTP, Guillain-Barré and myasthenic crisis",
    grade: "A",
    pageHref: "/tpe-autoimmune",
    type: "Therapy",
    verdict: "Standard of care; decades of trial evidence behind it",
    rationale:
      "Plasma exchange is first-line therapy for all three and has been for decades. ASFA assigns Category I with Grade 1A recommendations, the strongest classification available on both axes. In TTP the effect is as large as anything in medicine: untreated mortality ran near 90%, and plasma exchange brought it under 20%. This row calibrates the rest of the scale. If you want to know what an A means here, it means this.",
    citation:
      "Connelly-Smith L, et al. Guidelines on the Use of Therapeutic Apheresis in Clinical Practice, Ninth Special Issue. J Clin Apher. 2023;38(2):77-278.",
    guidelineChip: "ASFA I",
    featured: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "glp-1-agonists",
    name: "GLP-1 agonists for obesity, type 2 diabetes or established cardiovascular disease",
    grade: "A",
    type: "Therapy",
    verdict: "Cardiovascular events fall in randomized trials; not for everyone",
    rationale:
      "SELECT randomized more than 17,000 adults with overweight or obesity and established cardiovascular disease, none of them diabetic, to semaglutide or placebo. Major adverse cardiovascular events fell by about 20%. That is a hard outcome in a population defined by body weight rather than by glycemia, which is what moves this out of the metabolic literature and into A. The grade covers those three populations. In lean, metabolically healthy adults there is no outcome data at all, and that row sits at C.",
    citation:
      "Lincoff AM, et al. Semaglutide and cardiovascular outcomes in obesity without diabetes. N Engl J Med. 2023;389(24):2221-2232.",
    featured: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "sglt2-inhibitors",
    name: "SGLT2 inhibitors in heart failure or chronic kidney disease",
    grade: "A",
    type: "Therapy",
    verdict: "Mortality and kidney benefit across multiple randomized trials",
    rationale:
      "Benefit is consistent across multiple independent randomized trials in both conditions: fewer cardiovascular deaths, fewer heart failure hospitalizations, slower progression of kidney disease. DAPA-HF established it in heart failure with reduced ejection fraction, and DAPA-CKD and EMPA-KIDNEY established it in chronic kidney disease, including in patients without diabetes. Replication across different sponsors, molecules and populations is exactly what separates an A from a B. Outside heart failure and kidney disease, the longevity claim made for this class is a different and much weaker one.",
    citation:
      "McMurray JJV, et al. Dapagliflozin in patients with heart failure and reduced ejection fraction. N Engl J Med. 2019;381(21):1995-2008.",
    lastReviewed: REVIEWED,
  },
  {
    id: "testosterone-hypogonadism",
    name: "Testosterone replacement for diagnosed hypogonadism",
    grade: "A",
    type: "Therapy",
    verdict: "Symptom benefit is real; MACE safety settled, clot and AFib trade-offs",
    rationale:
      "Symptom relief is a health outcome, and for men with biochemically confirmed hypogonadism the randomized evidence for it is strong across sexual function, mood, bone density and lean mass. TRAVERSE settled the cardiovascular question that hung over the field for a decade, finding non-inferiority for major adverse cardiac events in more than 5,000 men. The same trial found higher rates of pulmonary embolism, atrial fibrillation and acute kidney injury, which is why the verdict line names those trade-offs rather than claiming a clean safety profile. The grade applies to diagnosed deficiency only; for men with normal levels, see the C row.",
    citation:
      "Lincoff AM, et al. Cardiovascular safety of testosterone-replacement therapy. N Engl J Med. 2023;389(2):107-117.",
    lastReviewed: REVIEWED,
  },
  {
    id: "creatine",
    name: "Creatine for muscle and strength in aging",
    grade: "A",
    type: "Therapy",
    verdict: "Repeated randomized trials; outcomes are strength, not longevity",
    rationale:
      "Creatine combined with resistance training produces greater gains in lean mass and strength in older adults than resistance training alone, across dozens of randomized trials and several meta-analyses. The absolute effect is modest and the direction is consistent, which is the pattern you want to see. It is also among the most studied supplements in existence, with a long safety record at standard doses. The grade covers muscle and strength. The cognitive data is earlier, less consistent, and concentrated in sleep-deprived and vegetarian subjects; it does not carry this grade.",
    citation:
      "Chilibeck PD, et al. Effect of creatine supplementation during resistance training on lean tissue mass and muscular strength in older adults: a meta-analysis. Open Access J Sports Med. 2017;8:213-226.",
    lastReviewed: REVIEWED,
  },
  {
    id: "guideline-cancer-screening",
    name: "Guideline cancer screening (colon, breast, cervical, lung)",
    grade: "A",
    type: "Test",
    verdict: "Each has mortality data behind it; this is the floor",
    rationale:
      "Each of these has mortality data behind it and a USPSTF A or B recommendation, which is the only reason they share a row. They are not equivalent. Cervical screening prevents cancer outright by removing precursor lesions, lung CT applies only to people with substantial smoking history, and the arguments about mammography frequency and starting age are real and unresolved. What they share is that someone ran the trials and the trials showed fewer deaths. This is the floor, and no other screening test on this board has cleared it.",
    citation:
      "US Preventive Services Task Force. Screening for colorectal cancer: US Preventive Services Task Force recommendation statement. JAMA. 2021;325(19):1965-1977.",
    guidelineChip: "USPSTF A/B",
    lastReviewed: REVIEWED,
  },
  {
    id: "statins",
    name: "Statins in the right patient",
    grade: "A",
    type: "Therapy",
    verdict: "Large mortality trials; the argument is who, not whether",
    rationale:
      "The Cholesterol Treatment Trialists meta-analyses pooled individual patient data from more than 170,000 participants and found that each 1 mmol/L reduction in LDL cholesterol lowers major vascular events by roughly a fifth, with benefit proportional to a patient's absolute risk. In secondary prevention the question is settled. In primary prevention the argument is about who, not whether, which is the work the qualifier in the title is doing. USPSTF gives a B for adults aged 40 to 75 with risk factors.",
    citation:
      "Cholesterol Treatment Trialists' Collaboration. Efficacy and safety of LDL-lowering therapy: meta-analyses of individual participant data from randomised trials. Lancet. 2010 and 2012.",
    guidelineChip: "USPSTF B",
    lastReviewed: REVIEWED,
  },

  // ───────────────────────── B: Credible signal ─────────────────────────
  {
    id: "plasma-exchange-alzheimers",
    name: "Plasma exchange for Alzheimer's",
    grade: "B",
    pageHref: "/tpe-alzheimers",
    type: "Therapy",
    verdict: "Meaningful functional signal in one trial; cognitive co-primary missed",
    rationale:
      "AMBAR randomized 347 patients with mild to moderate Alzheimer's across 41 sites in the United States and Spain, 322 of whom received treatment, three to one against sham apheresis. It met its functional co-primary, ADCS-ADL at P = .03, and missed its cognitive one, ADAS-Cog at P = .06, with the effect driven almost entirely by the moderate-disease group. ASFA places it at Category III, Grade 2A: the role is not established, but the evidence quality is rated A, which is unusual in a category where most entries carry 2C. A smaller non-randomized Argentine study points the same direction. One trial that split its co-primaries, with high-quality evidence and no independent replication, is what a B looks like.",
    citation:
      "Boada M, et al. A randomized, controlled clinical trial of plasma exchange with albumin replacement for Alzheimer's disease: primary results of the AMBAR study. Alzheimers Dement. 2020;16(10):1412-1425. · Connelly-Smith L, et al. J Clin Apher. 2023;38(2):77-278.",
    guidelineChip: "ASFA III, 2A",
    postSlug: "ambar-study-part-1",
    featured: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "lipoprotein-a-testing",
    name: "Lipoprotein(a) testing",
    grade: "B",
    type: "Test",
    verdict: "Causal, one-time, and it moves your LDL targets today",
    rationale:
      "Lp(a) is among the most strongly causal risk markers in cardiology, supported by Mendelian randomization rather than association alone. It is genetically determined and stable, so a single measurement lasts a lifetime. An elevated result lowers ApoB and LDL targets, justifies earlier statin, ezetimibe or PCSK9 therapy, and triggers cascade screening of first-degree relatives, and each of those downstream actions has outcome evidence behind it. No trial has randomized anyone to Lp(a)-guided management, which is what holds it at B rather than A.\n\n**On Lp(a)HORIZON:** pelacarsen cut median Lp(a) from 236 to 64.4 nmol/L, about 72%, and produced no reduction in major adverse cardiovascular events over a median 4.7 years (12.3% vs 12.1%, HR 1.02, 95% CI 0.90-1.15, P=0.76, 8,350 randomized). That is a result about pelacarsen as a therapy, in secondary prevention, on modern background treatment. It says nothing about Lp(a) as a risk marker, because the test's clinical job today is to intensify conventional management, not to trigger Lp(a)-lowering.",
    citation:
      "Cho L, Nicholls SJ, et al. Pelacarsen and cardiovascular outcomes in patients with high lipoprotein(a). N Engl J Med. 2026. doi:10.1056/NEJMoa2610159 (Lp(a)HORIZON). · Nissen SE, et al. Extended analyses of pelacarsen and cardiovascular outcomes in patients with high lipoprotein(a). NEJM Evid. 2026;5(12):EVIDoa2600373.",
    guidelineChip: "ACC/AHA: Class I",
    lastReviewed: REVIEWED,
  },
  {
    id: "apolipoprotein-b-testing",
    name: "Apolipoprotein B testing",
    grade: "B",
    type: "Test",
    verdict: "Measures the causal particle; better risk marker than LDL alone",
    rationale:
      "ApoB counts atherogenic particles directly instead of estimating the cholesterol they carry, which matters most in exactly the people standard lipid panels mislead: metabolic syndrome, high triglycerides, or a well-controlled LDL-C with residual risk. Where ApoB and LDL-C disagree, ApoB is the better predictor of events. Acting on an elevated result means intensifying lipid-lowering therapy, and that has outcome evidence. What is missing is a trial randomizing patients to ApoB-guided against LDL-guided care, which is the same gap holding Lp(a) and CAC at B.",
    citation:
      "Sniderman AD, et al. Apolipoprotein B particles and cardiovascular disease: a narrative review. JAMA Cardiol. 2019;4(12):1287-1295. · The 2026 ACC/AHA guideline makes apoB a selective, Class IIa measurement rather than a universal one.",
    guidelineChip: "ACC/AHA: Class IIa",
    lastReviewed: REVIEWED,
  },
  {
    id: "coronary-artery-calcium",
    name: "Coronary artery calcium scoring",
    grade: "B",
    type: "Test",
    verdict: "Strongest risk reclassifier for the statin decision; no management trial",
    rationale:
      "CAC reclassifies cardiovascular risk more powerfully than any other test available. The 2026 ACC/AHA dyslipidemia guideline recommends selective use in men over 40 and women over 45 at borderline or intermediate risk, and ties the score directly to treatment: any calcium supports an LDL-C goal under 100 mg/dL, with lower targets as the score rises. It sits at B rather than A because no randomized trial has shown that CAC-guided care lowers events.\n\n**The harm flag is about the zero score.** Calcium is the end state of plaque, not its beginning, so a 45-year-old with substantial non-calcified plaque and a very high ApoB can score zero. The guideline guards against this by excluding diabetes, premature family history and smoking from the withhold-statin pathway. The people quoting their zero score online to dismiss an LDL of 250 are not following the guideline.",
    citation:
      "Blumenthal RS, Morris PB, Gaudino M, et al. 2026 ACC/AHA guideline on the management of dyslipidemia. Circulation. 2026;153(17):e1154-e1276.",
    guidelineChip: "ACC/AHA: selective use",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "mediterranean-diet",
    name: "Mediterranean dietary pattern",
    grade: "B",
    type: "Practice",
    verdict: "One large trial with a hard outcome and a messy history",
    rationale:
      "PREDIMED randomized roughly 7,400 high-risk adults to a Mediterranean diet supplemented with extra virgin olive oil, the same diet supplemented with nuts, or a control diet, and reported about a 30% reduction in major cardiovascular events over a median 4.8 years. Very few dietary patterns have been tested in a randomized trial with a hard endpoint at all. The trial was retracted and republished in 2018 after irregularities in how some sites randomized participants; the conclusions survived in attenuated form, and that history belongs in any honest citation of it. The nut arm performed about as well as the olive oil arm, which argues that the pattern rather than any single component did the work.",
    citation:
      "Estruch R, et al. Primary prevention of cardiovascular disease with a Mediterranean diet supplemented with extra-virgin olive oil or nuts. N Engl J Med. 2018;378(25):e34 (republished with corrected randomization reporting).",
    lastReviewed: REVIEWED,
  },
  {
    id: "extra-virgin-olive-oil",
    name: "Extra virgin olive oil as your main dietary fat",
    grade: "B",
    type: "Practice",
    verdict: "Replacing butter tracks with lower mortality; never tested alone",
    rationale:
      "Prospective cohort data consistently links higher olive oil intake to lower all-cause and cardiovascular mortality, with the clearest signal when olive oil **replaces** butter, margarine or mayonnaise rather than being added on top of existing calories. Substitution analysis is the strongest evidence available here, because no trial has ever isolated olive oil from the broader dietary pattern. The randomized evidence comes bundled inside PREDIMED, where the olive oil and nut arms performed similarly. The fat swap earns a B. The boutique high-polyphenol bottle taken as a daily shot is a different claim and sits at C.",
    citation:
      "Guasch-Ferré M, et al. Consumption of olive oil and risk of total and cause-specific mortality among U.S. adults. J Am Coll Cardiol. 2022;79(2):101-112 (observational cohort).",
    lastReviewed: REVIEWED,
  },

  // ───────────────────────── C: Early ─────────────────────────
  {
    id: "plasma-exchange-longevity",
    name: "Plasma exchange for longevity",
    grade: "C",
    pageHref: "/tpe-longevity",
    type: "Therapy",
    verdict:
      "Strong animal data and a first randomized trial; outcome data still to come",
    rationale:
      "The animal work is strong. Plasma dilution in aged mice improves muscle, liver and brain measures, and the effect appears to come from removing something in old plasma rather than adding anything young. Human data has started to follow: a randomized, placebo-controlled trial in 42 adults over 50 lowered epigenetic age against placebo, most clearly in the arm that added IVIG. I treat patients for this and I think it has a place in longevity medicine. It sits at C because the human endpoints so far are biomarkers, and no trial has yet measured function or survival. **What would move it:** a randomized trial in older adults with a functional endpoint.",
    citation:
      "Mehdipour M, Conboy IM, et al. Rejuvenation of three germ layers tissues by exchanging old blood plasma with saline-albumin. Aging (Albany NY). 2020;12(10):8790-8819. · Fuentealba M, Kiprov D, et al. Multi-omics analysis reveals biomarkers that contribute to biological age rejuvenation in response to single-blinded randomized placebo-controlled therapeutic plasma exchange. Aging Cell. 2025;24(8):e70103.",
    harm: true,
    postSlug: "neutral-blood-exchange-conboy-kiprov",
    featured: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "plasma-exchange-microplastics",
    name: "Plasma exchange for microplastic burden",
    grade: "C",
    pageHref: "/tpe-detox",
    type: "Therapy",
    verdict: "Lowers high burdens; tubing leaches at low ones, benefit unproven",
    rationale:
      "Weinstein and colleagues measured circulating microplastics before and after 174 single-plasma-volume exchanges in 114 patients and found net removal, but only above a starting burden of about 30 particles per 100 µL. Below that, particles were added to the circulation, leaching from the saline bags and apheresis tubing. That is a real finding and it is the opposite of the marketing. Whether lowering circulating microplastics changes any health outcome has not been studied at all. Seven of the paper's authors are associated with Circulate Health, which is worth knowing when reading it.",
    citation:
      "Weinstein R, et al. Can plasma exchange be used to lower the circulating burden of microplastics in human patients? J Clin Apher. 2026;41(3):e70135.",
    harm: true,
    postSlug: "plasma-exchange-microplastics",
    lastReviewed: REVIEWED,
  },
  {
    id: "galleri",
    name: "Galleri multi-cancer detection",
    grade: "C",
    type: "Test",
    verdict: "Finds real cancers; no survival benefit demonstrated yet",
    rationale:
      "Galleri finds real cancers, including cancers nobody is currently screening for, and it rarely cries wolf: the FDA's analysis puts the false positive rate at 0.15% and the cancer signal origin was correct in over 90% of true positives. It also misses about two thirds of cancers, and NHS-Galleri missed its primary endpoint, finding no reduction in combined stage III and IV diagnoses. Under this rubric the question for a test is whether acting on the result improves outcomes, and no trial has shown that yet. The FDA required a 35,000-participant post-approval study for the same reason.",
    citation:
      "US Food and Drug Administration. Summary of Safety and Effectiveness Data, P260005. 2026. · Sasieni P, et al. Effect of screening with multicancer early-detection test on late-stage cancer diagnosis. N Engl J Med. 2026;395(14):1374-1386.",
    guidelineChip: "FDA approved",
    postSlug: "galleri-fda-approved-what-the-numbers-say",
    featured: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "plasma-donation-pfas",
    name: "Plasma donation to lower PFAS",
    grade: "C",
    type: "Therapy",
    verdict: "Blood levels fall in a trial; health benefit unmeasured",
    rationale:
      "A randomized trial of repeated plasma donation showed meaningful reductions in circulating PFAS. That is a genuine finding about a genuine exposure, and it is cheap and low-risk compared with most things on this board. It is also a surrogate: nobody has shown that lowering blood PFAS lowers any disease outcome. **What would move it:** an outcome trial, or at minimum a demonstration that total body burden falls rather than just the circulating fraction.",
    citation:
      "Haugen M, et al. Effect of repeated plasma donation on PFAS concentrations in blood donors: a randomized controlled trial. Int J Hyg Environ Health. 2027;279:114950. · Gasiorowski R, et al. Effect of plasma and blood donations on levels of perfluoroalkyl and polyfluoroalkyl substances in firefighters in Australia. JAMA Netw Open. 2022;5(4):e226257.",
    postSlug: "plasma-donation-pfas-norway-trial",
    lastReviewed: REVIEWED,
  },
  {
    id: "glp-1-lean-adults",
    name: "GLP-1 agonists for lean, metabolically healthy adults",
    grade: "C",
    type: "Therapy",
    verdict: "No outcome data in this group; lean mass loss counts against",
    rationale:
      "The outcome evidence for this class is real and it is also specific: obesity, type 2 diabetes, established cardiovascular disease. In lean, metabolically healthy adults there is no outcome data at all. What is known is that a meaningful fraction of the weight lost is lean mass, which is precisely the wrong trade for someone whose goal is healthspan rather than a number on a scale. Gastrointestinal effects are common. The A row covers the populations that were studied; this is not one of them.",
    citation:
      "Lincoff AM, et al. Semaglutide and cardiovascular outcomes in obesity without diabetes. N Engl J Med. 2023.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "rapamycin",
    name: "Rapamycin for healthy aging",
    grade: "C",
    type: "Therapy",
    verdict: "Compelling animal data; no human longevity trial has reported",
    rationale:
      "Rapamycin has the strongest animal longevity data in existence. The NIA Interventions Testing Program extends lifespan in genetically heterogeneous mice, replicated across multiple independent sites, which is a bar almost nothing else clears. Human evidence is a different story: small trials with surrogate endpoints, nothing resembling a longevity outcome. It is also a real immunosuppressant, with stomatitis, metabolic effects and infection risk that scale with dose and schedule. Strong preclinical data and real harm is exactly the combination C exists for.",
    citation:
      "Harrison DE, et al. Rapamycin fed late in life extends lifespan in genetically heterogeneous mice. Nature. 2009;460(7253):392-395.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "testosterone-normal-levels",
    name: "Testosterone for men with normal levels",
    grade: "C",
    type: "Therapy",
    verdict:
      "Builds muscle and strength and may lift mood; costs fertility, raises hematocrit",
    rationale:
      "A reference range describes a population, not the man in front of you, and I believe testosterone helps some men whose levels are normal. The muscle data is solid: randomized trials in men with normal levels show gains in lean mass and strength that rise with dose, though the largest came at doses above replacement. Mood is a smaller signal. A meta-analysis of 27 randomized trials, covering men with low and normal levels, found a modest reduction in depressive symptoms. The most interesting result is T4DM, which enrolled about 1,000 men at metabolic risk with testosterone of 14 nmol/L (about 400 ng/dL) or lower and no pathological hypogonadism. At two years 12% had type 2 diabetes on testosterone against 21% on placebo, and the effect did not depend on where a man's level started.\n\nThe evidence on the other side is randomized too. TRAVERSE did not reproduce the diabetes result in men with hypogonadism, and trials in older men with low or low-normal levels mostly found no gain in function or quality of life. In T4DM, 22% of treated men crossed a hematocrit safety threshold against 1% on placebo. Treatment also suppresses sperm production, which matters to any man who still wants children. **What would move it:** a long-term trial in symptomatic men with normal levels, measuring how they feel and function against those costs.",
    citation:
      "Bhasin S, et al. N Engl J Med. 1996;335(1):1-7. · Bhasin S, et al. Am J Physiol Endocrinol Metab. 2001;281(6):E1172-E1181. · Walther A, et al. JAMA Psychiatry. 2019;76(1):31-40. · Wittert G, et al. (T4DM) Lancet Diabetes Endocrinol. 2021;9(1):32-45. · Bhasin S, et al. (TRAVERSE diabetes substudy) JAMA Intern Med. 2024;184(4):353-362. · Emmelot-Vonk MH, et al. JAMA. 2008;299(1):39-52. · Basaria S, et al. (TEAAM) JAMA. 2015;314(6):570-581.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "hyperbaric-oxygen",
    name: "Hyperbaric oxygen for aging",
    grade: "C",
    type: "Therapy",
    verdict: "Small trials, surrogate endpoints, heavy time burden",
    rationale:
      "Small trials report changes in telomere length and senescent cell counts after extended hyperbaric protocols. Those are surrogate markers, measured in few participants, with no functional or survival endpoint behind them. The time commitment is substantial, typically dozens of sessions, and barotrauma and oxygen toxicity are real if uncommon. The biology is not implausible. The evidence is early and the burden is high.",
    citation:
      "Hachmo Y, et al. Hyperbaric oxygen therapy increases telomere length and decreases immunosenescence in isolated blood cells: a prospective trial. Aging (Albany NY). 2020;12(22):22445-22456 (uncontrolled).",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "tadalafil-daily",
    name: "Tadalafil, daily low dose",
    grade: "C",
    type: "Therapy",
    verdict: "Mechanism and cohort signals; no outcome trial in healthy adults",
    rationale:
      "Daily low-dose PDE5 inhibition has a coherent mechanism through nitric oxide signalling and endothelial function, and observational cohorts have reported associations with lower dementia and cardiovascular risk. Those cohorts carry the usual confounding problem: men prescribed tadalafil differ from men who are not, in ways that are hard to adjust away. No outcome trial has been run in healthy adults. It is cheap, generally well tolerated, and entirely unproven for the use being sold.",
    citation:
      "Adesuyan M, et al. Phosphodiesterase type 5 inhibitors in men with erectile dysfunction and the risk of Alzheimer disease: a cohort study. Neurology. 2024;102(4):e209131.",
    lastReviewed: REVIEWED,
  },
  {
    id: "senolytics",
    name: "Senolytics (dasatinib + quercetin, fisetin)",
    grade: "C",
    type: "Therapy",
    verdict: "Striking animal data; human trials small and surrogate-only",
    rationale:
      "Clearing senescent cells improves function and extends lifespan in mice, and the mechanism is one of the more compelling in aging biology. Human trials so far are small, short, and report surrogate endpoints such as senescent cell burden and physical function in specific disease populations. The harm flag is not decoration: dasatinib is a BCR-ABL tyrosine kinase inhibitor, and cytopenias, pleural effusions and bleeding risk are its known toxicities. People are taking a leukemia drug off-label for aging on the strength of mouse data.",
    citation:
      "Justice JN, et al. Senolytics in idiopathic pulmonary fibrosis: results from a first-in-human, open-label, pilot study. EBioMedicine. 2019;40:554-563.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "epigenetic-clocks-serial",
    name: "Epigenetic clocks, repeated draws read as a trend",
    grade: "C",
    type: "Test",
    verdict: "Useful for studying an intervention; acting on the trend is untested",
    rationale:
      "This is the right way to use these tests to study an intervention: several baseline draws, several follow-ups, the same lab, the same clock and the same time of day, taken after the acute effects of a treatment have passed. Random noise averages down across repeated draws, and the reliability-corrected versions of these clocks bring most replicates within 1.5 years of each other. What you get is a trend worth reading. No single result, good or bad, should be taken as the answer. It is a C because no trial has shown that acting on the trend improves an outcome. **What would move it:** a trial randomizing people to clock-guided care against usual care, with a clinical endpoint.",
    citation:
      "Higgins-Chen AT, et al. Nat Aging. 2022;2(7):644-661. · Koncevičius K, et al. Epigenetic age oscillates during the day. Aging Cell. 2024;23(7):e14170.",
    postSlug: "two-clocks-one-blood-draw",
    lastReviewed: REVIEWED,
  },
  {
    id: "cgm-without-diabetes",
    name: "CGM in people without diabetes",
    grade: "C",
    type: "Test",
    verdict: "Tracks real glucose spikes; no evidence acting on them helps",
    rationale:
      "A continuous glucose monitor measures something real and does it well. Glucose variability and postprandial excursions are genuine physiology, and they differ meaningfully between people eating the same meal. What has not been shown is that acting on those readings improves any outcome in people without diabetes. The surrogate moves; nothing downstream of it has been demonstrated. **What would move it:** a trial randomizing non-diabetic adults to CGM-guided behaviour change against usual care, with a clinical endpoint.",
    citation:
      "Hall H, et al. Glucotypes reveal new patterns of glucose dysregulation. PLoS Biol. 2018;16(7):e2005143.",
    lastReviewed: REVIEWED,
  },
  {
    id: "high-polyphenol-olive-oil",
    name: "High-polyphenol olive oil as a supplement",
    grade: "C",
    type: "Practice",
    verdict: "Lipid surrogates move; no outcome data at any dose",
    rationale:
      "EUROLIVE randomized 200 men to olive oils of low, medium and high phenolic content and found dose-dependent reductions in oxidized LDL and related lipid markers. That establishes the phenolic fraction does something beyond plain monounsaturated fat. It establishes it on lab surrogates, over three-week periods, with no clinical endpoint anywhere in sight. Swapping butter for ordinary extra virgin olive oil earns a B. A high-polyphenol bottle drunk on top of your normal calories is this row.",
    citation:
      "Covas MI, et al. The effect of polyphenols in olive oil on heart disease risk factors: a randomized trial. Ann Intern Med. 2006;145(5):333-341.",
    lastReviewed: REVIEWED,
  },
  {
    id: "sauna",
    name: "Sauna",
    grade: "C",
    type: "Practice",
    verdict: "Consistent cohort data; confounding is hard to rule out",
    rationale:
      "Finnish cohort data links frequent sauna use to lower cardiovascular and all-cause mortality, with an apparent dose response by weekly frequency. The effect sizes are large enough to be interesting and the confounding is hard to dismiss: people who sauna four times a week in Finland differ from people who do not, in income, health status and social connection. Small trials show favourable changes in blood pressure and vascular function, which are surrogates. It is pleasant, low-risk and unproven.",
    citation:
      "Laukkanen T, et al. Association between sauna bathing and fatal cardiovascular and all-cause mortality events. JAMA Intern Med. 2015;175(4):542-548.",
    lastReviewed: REVIEWED,
  },
  {
    id: "cold-exposure",
    name: "Cold exposure",
    grade: "C",
    type: "Practice",
    verdict: "Real acute physiology; no longevity data, and blunts hypertrophy post-lifting",
    rationale:
      "The acute physiology is real: catecholamine release, brown adipose activation, measurable mood and alertness effects. None of it has been connected to a longevity or health outcome at any horizon. One thing has been shown repeatedly, and it cuts against a claim the recovery industry makes constantly: cold water immersion immediately after resistance training blunts hypertrophy and strength adaptation. If you are lifting to preserve muscle as you age, an ice bath afterwards works against the thing you are training for.",
    citation:
      "Roberts LA, et al. Post-exercise cold water immersion attenuates acute anabolic signalling and long-term adaptations in muscle to strength training. J Physiol. 2015;593(18):4285-4301.",
    lastReviewed: REVIEWED,
  },

  // ───────────────────────── D: Unlikely to help ─────────────────────────
  {
    id: "whole-body-mri",
    name: "Whole-body MRI screening",
    grade: "D",
    type: "Test",
    verdict: "A finding in one in three; cancer in one in seventy-five",
    rationale:
      "A pooled review of more than 6,000 screening whole-body MRI examinations in asymptomatic people found 17,961 abnormal findings. Of those, 91% were benign, 9% required further investigation, and the histologically confirmed cancer rate was 1.1%. A 2026 meta-analysis of 4,463 screened participants put confirmed malignancy at 1.4%. So you have about a one in three chance of leaving with something to worry about, roughly a one in seventy-five chance it is cancer, and no evidence the exercise extends your life. The ACR position is that there is not sufficient evidence to justify recommending total body screening in people without symptoms, risk factors or relevant family history.",
    citation:
      "Kwee RM, Kwee TC. Whole-body MRI for preventive health screening: a systematic review of the literature. J Magn Reson Imaging. 2019;50(5):1489-1503. · Zugni F, et al. Whole-body magnetic resonance imaging (WB-MRI) for cancer screening in asymptomatic subjects of the general population. Cancer Imaging. 2020;20(1):34. · The diagnostic yield of whole-body MRI as a multi-disease screening modality. J Gen Intern Med. 2026. doi:10.1007/s11606-026-10802-y. · American College of Radiology. Statement on screening total body MRI. April 2023.",
    guidelineChip: "ACR: insufficient evidence",
    harm: true,
    postSlug: "full-body-mri-screening-evidence",
    featured: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "epigenetic-clocks",
    name:
      "Epigenetic clocks, one test before and one after",
    grade: "D",
    type: "Test",
    verdict: "The noise floor is larger than the signal",
    rationale:
      "As a classifier of biological age across a population, methylation clocks measure something real. As a single before-and-after comparison in one person, they fail on arithmetic. On the original versions of six prominent clocks, technical noise alone moved replicates of the same sample by up to nine years, which is larger than the effect anyone is trying to detect. One pair of numbers tells you almost nothing about what you did in between. This is a grade about the shortcut, not the science. The version done properly has its own row at C.",
    citation:
      "Higgins-Chen AT, et al. A computational solution for bolstering reliability of epigenetic clocks: implications for clinical trials and longitudinal tracking. Nat Aging. 2022;2(7):644-661.",
    postSlug:
      "two-clocks-one-blood-draw",
    lastReviewed: REVIEWED,
  },
  {
    id: "metformin-longevity",
    name: "Metformin for longevity in healthy adults",
    grade: "D",
    type: "Therapy",
    verdict: "Failed the ITP mouse lifespan test and 21-year human mortality; blunts exercise gains",
    rationale:
      "Metformin is well supported for type 2 diabetes and does delay progression in high-risk prediabetes. The off-label healthy-aging claim is what earns this grade, and it has failed on three fronts. The NIA Interventions Testing Program, the one program designed to test lifespan properly, did not find a lifespan extension with metformin alone in genetically heterogeneous mice. The Diabetes Prevention Program Outcomes Study followed participants for 21 years and found no mortality benefit. And metformin has been shown to blunt the hypertrophy and strength adaptation gained from resistance training in older adults, which works directly against the thing most people taking it for longevity are also trying to do.",
    citation:
      "Lee CG, et al. (Diabetes Prevention Program Research Group). Diabetes Care. 2021;44(12):2775-2782 (all-cause mortality HR 0.99, 95% CI 0.79-1.25). · Strong R, et al. Aging Cell. 2016;15(5):872-884 (ITP). · Walton RG, et al. Metformin blunts muscle hypertrophy in response to progressive resistance exercise training in older adults (MASTERS). Aging Cell. 2019;18(6):e13039.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "oral-nad-precursors",
    name: "Oral NAD+ precursors (NMN, NR)",
    grade: "D",
    type: "Therapy",
    verdict: "NAD+ rises; the endpoints that were tested came back null",
    rationale:
      "NAD+ precursors do what they claim at the level of the surrogate: oral nicotinamide riboside and nicotinamide mononucleotide reliably raise blood NAD+. The clinical endpoints are where it falls apart. Multiple randomized trials of NR found no effect on insulin sensitivity, energy expenditure or exercise capacity, and a pooled analysis of NMN and NR found a negligible effect on skeletal muscle mass and function. No human trial has tested a lifespan or aging outcome at any dose. The mechanism is demonstrated and the benefit is not, which is the distinction this grade is for.",
    citation:
      "Prokopidis K, et al. The effect of nicotinamide mononucleotide and riboside on skeletal muscle mass and function: a systematic review and meta-analysis. J Cachexia Sarcopenia Muscle. 2025;16(3):e13799.",
    lastReviewed: REVIEWED,
  },
  {
    id: "eboo",
    name: "EBOO as blood filtration or detox",
    grade: "D",
    type: "Therapy",
    verdict: "Sold as filtration; the device exchanges gas, it cannot filter",
    rationale:
      "EBOO is marketed as filtering the blood. The circuit is a gas exchanger: it oxygenates and ozonates, it does not remove solutes, and there is no filtering mechanism doing what the marketing describes. No controlled trial has tested it as filtration or detox. The one randomized trial, 28 patients in 2005, was for skin lesions in peripheral artery disease and has never been independently replicated. Ozone itself is classified under 21 CFR 801.415 as a toxic gas with no known useful medical application, which is an unusual thing to find at the centre of a wellness treatment.",
    citation:
      "Di Paolo N, et al. Extracorporeal blood oxygenation and ozonation (EBOO): a controlled trial in patients with peripheral artery disease. Int J Artif Organs. 2005;28(10):1039-1050. · 21 CFR 801.415, Maximum acceptable level of ozone.",
    harm: true,
    postSlug: "is-eboo-blood-filtration",
    featured: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "urine-mycotoxin-testing",
    name: "Urine mycotoxin testing",
    grade: "D",
    type: "Test",
    verdict: "No validated thresholds; results should not change management",
    rationale:
      "These panels detect mycotoxin metabolites in urine, which is technically true and clinically empty. There are no validated reference ranges for the population being tested, no established link between a given urinary level and any disease state, and no evidence that acting on a result improves anything. Diet is a major and uncontrolled contributor to what shows up. A positive result reliably produces a treatment protocol, and that is the problem rather than the point.",
    citation:
      "Kawamoto M, et al. Notes from the field: use of unvalidated urine mycotoxin tests for the clinical diagnosis of illness - United States, 2014. MMWR Morb Mortal Wkly Rep. 2015;64(6):157-158.",
    lastReviewed: REVIEWED,
  },
  {
    id: "gut-microbiome-testing",
    name: "Commercial gut microbiome testing",
    grade: "D",
    type: "Test",
    verdict: "Sold as personalized nutrition; the science cannot carry the claims",
    rationale:
      "Sequencing a stool sample tells you what was in that stool sample. Turning that into personalized nutrition advice requires validated thresholds linking specific taxa to specific outcomes, and those do not exist. Results are unstable between samples, between labs, and between sequencing methods. The underlying science is genuinely exciting and genuinely early, and nothing about it currently supports a consumer report that tells you which foods to eat.",
    citation:
      "Porcari S, et al. International consensus statement on microbiome testing in clinical practice. Lancet Gastroenterol Hepatol. 2025;10(2):154-167.",
    lastReviewed: REVIEWED,
  },
  {
    id: "iv-nad-infusions",
    name: "IV NAD+ infusions",
    grade: "D",
    type: "Therapy",
    verdict: "No trial data, and the oral version already failed its endpoints",
    rationale:
      "There is no trial data for intravenous NAD+ at all. What there is instead is a clean inference: the cheap oral precursors demonstrably raise NAD+, and raising NAD+ did not improve the endpoints that were tested. Raising the same molecule faster inherits that failure rather than escaping it. Infusions also carry line-associated risk and several hours of chair time, for a mechanism whose downstream benefit has already come back null.",
    citation: "See the oral NAD+ row above for the trial evidence.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "detox-iv-cocktails",
    name: "Detox IV cocktails",
    grade: "D",
    type: "Therapy",
    verdict: "Vitamins and saline; the premise has no support",
    rationale:
      "These are vitamins and saline. The premise, that healthy people accumulate toxins that intravenous micronutrients clear, has no support: the liver and kidneys do that work, and nothing in a standard infusion bag accelerates it. Oral absorption is adequate for every component in anyone with a functioning gut. The route adds line-associated infection risk without adding benefit.",
    citation:
      "Ali A, et al. Intravenous micronutrient therapy (Myers' Cocktail) for fibromyalgia: a placebo-controlled pilot study. J Altern Complement Med. 2009;15(3):247-257 (34 patients; no significant difference from placebo). Cited as the closest controlled trial; none tests a detox claim.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "commercial-exosome-infusions",
    name: "Commercial exosome infusions",
    grade: "D",
    type: "Therapy",
    verdict: "Unapproved, uncharacterized biologics; the premise fails before efficacy",
    rationale:
      "Extracellular vesicles are real biology with legitimate academic trials running. Commercial exosome products are a different object: no FDA-approved exosome product exists for any indication, the vials sold at cash-pay clinics are poorly characterized in vesicle count and cargo, and the FDA has issued safety communications after serious adverse events including bacterial infections. An unapproved, uncharacterized biologic given intravenously for rejuvenation fails the clinical premise before efficacy is even in question.",
    citation: "FDA public safety notification on exosome products, 2019 and subsequent communications.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "pemf-devices",
    name: "PEMF devices for longevity or recovery",
    grade: "D",
    type: "Therapy",
    verdict: "Device claims far outrun what the trials show",
    rationale:
      "Pulsed electromagnetic field devices have FDA clearance for specific indications including bone growth stimulation, and this grade is not about those. The longevity and recovery claims are the ones being sold to consumers, and the trials behind them are small, heterogeneous, and short, with effect sizes that do not survive contact with better methodology. The marketing describes an intervention the evidence does not.",
    citation:
      "Picelli A, et al. Effects of pulsed electromagnetic fields on bone fractures: a systematic review update. Eur J Phys Rehabil Med. 2024;60(6):989-994. Cited for the narrow indication where PEMF has evidence, which is not the longevity claim.",
    lastReviewed: REVIEWED,
  },
  {
    id: "hydrogen-water",
    name: "Hydrogen water",
    grade: "D",
    type: "Therapy",
    verdict: "Thin mechanism; human trials small and unconvincing",
    rationale:
      "The proposed mechanism is selective scavenging of hydroxyl radicals by molecular hydrogen. The amount of hydrogen that dissolves in water at ordinary pressure is small, it degasses quickly, and the human trials are small, brief and inconsistent, with surrogate endpoints and no replication. This is a case where the chemistry is the first problem and the trial quality is the second.",
    citation:
      "Zanini D, et al. The effects of 6-month hydrogen-rich water intake on molecular and phenotypic biomarkers of aging in older adults aged 70 years and over: a randomized controlled pilot trial. Exp Gerontol. 2021;155:111574.",
    lastReviewed: REVIEWED,
  },
  {
    id: "stem-cell-infusions",
    name: "Commercial stem cell infusions for aging",
    grade: "D",
    type: "Therapy",
    verdict: "Unapproved and uncharacterized; serious adverse events reported",
    rationale:
      "No stem cell product is approved for aging, and the preparations sold at cash-pay clinics are not characterized in any way a laboratory would recognize: cell count, viability and identity vary between vials and between clinics. Serious adverse events have been reported, including infections and, in the case of intraocular injections, blindness. The FDA has taken enforcement action against clinics in this space. This is an unapproved biologic sold on a premise that has not been tested in the population receiving it.",
    citation: "FDA warnings and enforcement actions regarding unapproved stem cell products.",
    harm: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "young-plasma",
    name: "Young plasma transfusion",
    grade: "D",
    type: "Therapy",
    verdict: "No controlled human data; FDA warned against it in 2019",
    rationale:
      "The parabiosis literature is real and interesting, and it does not say what this product claims. The strongest version of that work suggests the benefit comes from diluting something in old plasma rather than from adding something in young plasma, which is an argument for removal rather than infusion. No controlled human trial supports young plasma for aging. The FDA issued a safety alert in 2019 warning consumers against it, and transfusion carries its own risks, which are acceptable when there is an indication and not when there is not.",
    citation: "FDA safety alert on young donor plasma infusions, February 2019.",
    guidelineChip: "FDA warning",
    harm: true,
    lastReviewed: REVIEWED,
  },

  // ───────────────────────── I: Insufficient ─────────────────────────
  {
    id: "bpc-157",
    name: "BPC-157 for injury or longevity",
    grade: "I",
    type: "Therapy",
    verdict: "Rodent data from mostly one lab; no controlled human trials",
    rationale:
      "BPC-157 is a synthetic peptide fragment with a plausible mechanism in angiogenesis and tendon or gut repair, and the premise is not absurd. The problem is an evidence vacuum: nearly the entire preclinical literature comes from a single research group, independent replication is thin, and there are essentially no controlled human efficacy or safety trials. That is what I means. It is not a polite D, and it is not a C either, because C requires independently replicated animal data and this does not have it. The harm flag covers unknown human pharmacokinetics, unresolved questions about angiogenesis and tumour growth, and wide purity and dosing variability in gray-market and compounded vials.",
    citation:
      "Masnec S, et al. Pharmaceuticals (Basel). 2025;18(12):1822 - one of many BPC-157 papers from the same Zagreb pharmacology group that produced essentially the entire literature. That single-source concentration, not any individual finding, is the reason for the I.",
    harm: true,
    featured: true,
    lastReviewed: REVIEWED,
  },
  {
    id: "proteomic-organ-age",
    name: "Proteomic organ-age panels",
    grade: "I",
    type: "Test",
    verdict: "Real science; no evidence that acting on it helps",
    rationale:
      "Plasma proteomics can estimate the biological age of individual organs, and the underlying work is legitimate and interesting science. What does not exist is any evidence that acting on a result changes an outcome. Nobody has shown what a patient or physician should do differently when a panel reports a heart four years older than its owner, and no prospective study has tested whether doing anything about it helps. The assay is real; the clinical utility is entirely unmeasured.",
    citation:
      "Oh HS, Rutledge J, Wyss-Coray T, et al. Organ aging signatures in the plasma proteome track health and disease. Nature. 2023;624(7990):164-172.",
    lastReviewed: REVIEWED,
  },
  {
    id: "polygenic-risk-scores",
    name: "Polygenic risk scores for primary prevention",
    grade: "I",
    type: "Test",
    verdict: "Statistically valid; added value over family history unproven",
    rationale:
      "Polygenic risk scores are statistically valid at a population level and they do stratify risk. Whether they add meaningfully to standard risk factors and a decent family history, in the individual sitting in front of you, is unresolved. Performance also varies substantially by ancestry, because the training cohorts were overwhelmingly European. No trial has randomized patients to PRS-guided prevention against usual care with a clinical endpoint.",
    citation:
      "Yu C, et al. Circulating biomarkers and polygenic scores for cardiovascular risk prediction in healthy older adults: differential and complementary contributions. Atherosclerosis. 2026;421:121881.",
    lastReviewed: REVIEWED,
  },
]

/**
 * Plasma exchange is graded per indication, so its evidence card shows all
 * four rows instead of one letter. Grades are read from the entries above.
 */
export const PLASMA_EXCHANGE_INDICATIONS: {
  id: string
  label: string
  detail?: string
  restsOn: string
}[] = [
  {
    id: "plasma-exchange-asfa-category-i",
    label: "ASFA Category I disease",
    detail: "TTP, Guillain-Barré, myasthenic crisis",
    restsOn: "Standard of care. Decades of trial evidence and guideline backing. Nobody argues about this one.",
  },
  {
    id: "plasma-exchange-alzheimers",
    label: "Alzheimer's disease",
    restsOn:
      "One large randomized trial, which met its functional co-primary and missed its cognitive one. Effect sizes larger than the approved drugs. A smaller non-randomized study points the same way. No independent replication yet.",
  },
  {
    id: "plasma-exchange-longevity",
    label: "Longevity and healthy aging",
    restsOn:
      "Strong animal work, a real mechanism, and one randomized trial showing lower epigenetic age. No functional or survival data yet. I treat patients for this and tell them exactly that.",
  },
  {
    id: "plasma-exchange-microplastics",
    label: "Microplastic burden",
    restsOn:
      "Circulating particles fall at higher starting burdens. At low ones the apheresis tubing leaches particles back in. Whether any of it changes health is unstudied.",
  },
]

/**
 * Epigenetic clocks are graded by how they are used, so posts about them show
 * both rows, the same way plasma exchange shows all four.
 */
export const EPIGENETIC_CLOCK_USES: typeof PLASMA_EXCHANGE_INDICATIONS = [
  {
    id: "epigenetic-clocks-serial",
    label: "Repeated draws, read as a trend",
    restsOn:
      "Several baselines, several follow-ups, same lab, same clock, same time of day. A sound way to study an intervention. No trial has tested whether acting on the trend helps.",
  },
  {
    id: "epigenetic-clocks",
    label: "One test before, one test after",
    restsOn: "Technical noise can be larger than the effect. One pair of numbers cannot carry a conclusion.",
  },
]

/** Footer notes on the plasma exchange evidence card. */
export const PLASMA_EXCHANGE_CARD_NOTES = [
  {
    kicker: "Risk",
    title: "Low in trained hands",
    text: "Citrate reactions, vascular access, transient hypotension. Higher where staffing or emergency equipment is thin.",
  },
  {
    kicker: "Disclosure",
    title: "I perform this procedure",
    text: "Associate Medical Director at Global Apheresis. Grade the evidence, not the business.",
  },
]

/* ── Helpers ── */

export function getEntry(id: string): ScorecardEntry | undefined {
  return scorecard.find((e) => e.id === id)
}

export function getEntryByPostSlug(slug: string): ScorecardEntry | undefined {
  return scorecard.find((e) => e.postSlug === slug)
}

export function isPlasmaExchangeEntry(entry: ScorecardEntry): boolean {
  return PLASMA_EXCHANGE_INDICATIONS.some((i) => i.id === entry.id)
}

export function isEpigeneticClockEntry(entry: ScorecardEntry): boolean {
  return EPIGENETIC_CLOCK_USES.some((i) => i.id === entry.id)
}

export function getFeatured(): ScorecardEntry[] {
  return scorecard.filter((e) => e.featured)
}

export function countByGrade(grade: Grade): number {
  return scorecard.filter((e) => e.grade === grade).length
}

/** The most recent lastReviewed date across all entries (ISO). */
export function latestReview(): string {
  return scorecard.reduce((max, e) => (e.lastReviewed > max ? e.lastReviewed : max), "")
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** "2026-12-19" -> "19 Dec 2026", without timezone drift. */
export function formatReviewDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** "44 graded · 7 at A · 14 at D · last reviewed 19 Dec 2026", derived from the data. */
export function summaryLine(): string {
  return `${scorecard.length} graded · ${countByGrade("A")} at A · ${countByGrade("D")} at D · last reviewed ${formatReviewDate(latestReview())}`
}
