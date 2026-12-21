---
title: "Two Clocks, One Blood Draw: A Pathologist's Audit of Biological Age Tests"
metaTitle: "Biological Age Tests: A Pathologist's Audit"
ogTitle: "Biological Age Tests: A Pathologist's Audit | Dr. Green"
date: "2026-12-20"
author: "Dr. Allen P. Green"
excerpt: "Send one tube to two companies and you can get biological ages years apart. That is not a scandal, and it is not a reason to trust either number. It happens because the clocks were trained to answer different questions, and because the measurement itself is noisier than the results page admits."
description: "Why two epigenetic age tests disagree on one blood sample, what the clocks were trained on, and what a test must clear to change what you do."
image: "/images/blog/The_biomarker_question.webp"
imageAlt: "Blood collection tubes arranged in a laboratory rack"
tags: "labs, biomarkers, aging"
keywords: "biological age test accuracy, epigenetic clock reliability, dnam age test, biological age vs chronological age, are epigenetic clocks accurate"
pillar: "none"
hideCta: true
citationName: "A computational solution for bolstering reliability of epigenetic clocks: implications for clinical trials and longitudinal tracking"
citationAuthors: "Higgins-Chen AT, Thrush KL, Wang Y, et al."
citationJournal: "Nature Aging"
citationYear: "2022"
citationUrl: "https://doi.org/10.1038/s43587-022-00248-2"
---

A patient brought me two biological age reports last year. Same person, blood drawn within a few weeks of each other, two different companies. One said she was six years younger than her birth certificate. The other said she was three years older. She wanted to know which one was right.

The honest answer is that the question is malformed, and the reason why is more interesting than either number. It is not even a two-companies problem. Split a single tube in half, send both halves to the same lab, and the two answers can still come back years apart.

**In short:** Epigenetic clocks measure something real. They disagree with each other because they were trained to predict different things: some were built to predict chronological age, some to predict mortality, and some to predict the rate at which a person is deteriorating. On top of that, the measurement itself carries technical noise large enough to move a result by years on the same sample. The clocks are good science. Tracking an intervention with them can be worth doing, but almost nobody does it in a way that can support the conclusion they draw, and the gap between those two things is where the money goes.

## The Three Questions I Ask About Any Lab Test

I am a [Board-Certified Clinical Pathologist](/about), which mostly means my job is deciding what a laboratory result is allowed to change. There is a standard framework for this and it is worth borrowing, because it separates three things that marketing tends to blend.

**Analytical validity.** Does the test measure what it claims, reproducibly? Run the same sample twice, get the same answer?

**Clinical validity.** Does the thing it measures correlate with the thing you care about, in people?

**Clinical utility.** Does acting on the result improve outcomes?

A test can pass the first two and fail the third completely. That is not an exotic edge case; it is the single most common way a plausible test turns out to be useless. Biological age tests are currently a clean example.

## Analytical Validity: The Part Nobody Mentions

Start with the simplest version of the question. If you split one tube of blood and run both halves, do you get the same age back?

Not reliably. Higgins-Chen and colleagues examined this directly and found that technical noise alone produced deviations of up to nine years between replicates across six prominent epigenetic clocks. Same sample. Same person. Same day. The variation came from the measurement, not from the biology.

Nine years is larger than almost any effect a longevity intervention claims to produce. If you take a test, start a protocol, retest six months later and find you are three years younger, you cannot distinguish that from the test being in a different mood. The authors proposed a computational fix using principal components, which materially improves reliability, and the better labs have adopted versions of it. Many consumer products have not, and very few results pages tell you which category the test you bought falls into.

This is the part I find hardest to forgive. Reporting a point estimate to the decimal when your replicate variability is measured in years is a presentation choice, not a measurement limitation. Any clinical laboratory reporting a result that unstable would be required to state the imprecision alongside it.

## Clinical Validity: They Were Trained on Different Questions

Here is why two clocks give two answers, and it is not because one is broken.

An epigenetic clock is a statistical model. You take methylation levels at a set of sites across the genome, and you fit them to predict some target. The target you choose determines what the clock is. There are three generations, and they were aimed at three different things.

**First generation, trained on chronological age.** Horvath's multi-tissue clock and Hannum's blood-based clock were both built to predict how old someone is. They do it remarkably well. But notice what that means: a clock trained to predict your birthday is penalized, during training, for noticing that you are sick. Any signal that distinguishes an unhealthy fifty-year-old from a healthy one is error from the model's point of view. These clocks are excellent at the task they were given and that task is not the one consumers think they bought.

**Second generation, trained on health and mortality.** Levine's PhenoAge was fit against a composite of clinical measures that capture phenotypic age rather than calendar age. Lu and Horvath's GrimAge went further, building methylation-based surrogates for plasma proteins and smoking history, then using those to predict time to death. GrimAge is strongly associated with mortality, coronary heart disease and cancer. These clocks are answering "how worn is this person," which is much closer to the question people are actually asking.

**Third generation, trained on rate of change.** DunedinPACE was built differently again. Rather than estimating a state, it estimates a pace: how fast a person is deteriorating per calendar year, derived from longitudinal data in a birth cohort followed for decades.

Now put those side by side. A first-generation clock, a mortality-trained clock and a pace-of-aging clock, run on the same tube, are answering three different questions. Expecting them to agree is like expecting your weight, your blood pressure and your VO2 max to produce the same number.

When two tests disagree, the first thing to establish is whether they were measuring the same thing. Usually, here, they were not.

## Clinical Utility: The Gap That Matters

Suppose we solved both problems above. Suppose the measurement were rock solid and you knew exactly which question your clock was answering.

The thing still missing is the one that decides whether a test is worth taking: has anyone shown that acting on the result improves an outcome?

No trial has randomized people to clock-guided care against usual care and measured what happened to them. Not one. Every intervention study using these clocks has used the clock as the endpoint, which is a different claim entirely. Showing that an intervention moves a biomarker is not the same as showing that the intervention helps, and the history of medicine is substantially a list of occasions where those two came apart.

This is also why the clocks appear twice on [my evidence scorecard](/evidence#epigenetic-clocks-serial). One test before and one test after sits at a D: the noise can be larger than the effect, so the comparison cannot carry the conclusion people draw from it. Repeated draws, timed properly and read as a trend, sit at a C. Done that way the measurement becomes interpretable, and I think it is a sound way to study an intervention. It is not higher than a C because nobody has yet shown that acting on the trend improves an outcome.

## If You Are Going to Track an Intervention, Track It Properly

Everything above is an argument about how this is usually done, not about whether it can be done. It can. It is just that the standard approach, one draw before and one draw after with a confident number on each, is the version least able to support the conclusion people take from it.

Here is what a measurement would need to clear the objections in this article.

**More than one baseline.** The nine-year noise figure describes a single pair of measurements. Noise that is random averages down. Three or four draws spread over several weeks before the intervention give you something the single-pair approach never has: the person's own variability. Without that number you cannot say whether a change is larger than the wobble.

**More than one follow-up.** Same reasoning on the other side.

**Timing that is not confounded by the intervention itself.** This is the one most often missed. A whole-blood DNA methylation clock reads the average methylation of whatever leukocyte mixture is in the tube, so anything that shifts white cell proportions, such as an acute infection, heavy training, corticosteroids, or immune remodeling after a procedure, can move the number without changing biological age. Blood-chemistry clocks like clinical PhenoAge are more acutely exposed again, since they directly input albumin, C-reactive protein, lymphocyte percent and white cell count: any procedure that replaces albumin or clears circulating proteins will move that score immediately, for reasons that have nothing to do with aging. A sample drawn during or immediately after such a procedure is measuring the procedure. Draw once the acute effects have resolved, and state in the write-up when the sample was taken.

**The same conditions every time.** When researchers drew blood around the clock and ran 17 epigenetic clocks on it, 13 of them moved with the time of day, reading youngest near midnight and oldest near noon. Draw at the same hour, use the same lab, and stay on the same clock. Reschedule if the person has just had surgery or a serious illness, because biological age estimates can rise under that kind of stress and come back down with recovery.

**Reliability-corrected clocks.** The principal component versions brought most replicates within 1.5 years of each other. If the provider has not adopted the principal component versions, the noise floor is the one from the top of this article.

**Report the variance, not just the change.** Give the person their own pre-period spread alongside the post-period number. A reader can then judge the signal themselves, which is the entire difference between a measurement and a marketing claim.

**Read the trend, not the reading.** No single result is the answer, whether it flatters you or frightens you. The question is which way the line moves across several draws, and whether it moves further than that person's own baseline wobble.

Do all of that and you have turned an uninterpretable comparison into an interpretable one. What you still do not have is attribution. No control period means you cannot say the intervention caused the change rather than the season, the new gym membership or the regression to the mean that brought the person in at their worst. Precision does not fix that. A precise measurement of the wrong quantity is still the wrong quantity.

But weak evidence, honestly labeled, beats no information. If a year of an expensive protocol moves nothing across repeated draws, that is a reason to reconsider it. The failure is not using the test. The failure is using one pair of numbers and calling it a result.


## What These Tests Are Actually Good For

Research, and they are genuinely valuable there.

Across populations, these clocks carry real signal. Age acceleration measured by second-generation clocks is associated with mortality, cardiovascular disease and cancer incidence, in large cohorts, after adjustment. That is a meaningful scientific finding and it has opened up a productive field.

The move from population association to individual guidance is where it breaks. A biomarker can be strongly associated with outcomes across ten thousand people and still be too noisy to tell one person anything useful about themselves this year. Those are different statistical claims and only the first has been established.

## If You Have Already Taken One

Three things worth knowing.

**Find out which clock you were sold.** If the report does not say whether it is reporting a first-generation age estimate, a mortality-trained estimate like GrimAge or PhenoAge, or a pace measure like DunedinPACE, that omission tells you something about how carefully the rest of it was assembled.

**Do not retest with a single follow-up draw to evaluate an intervention.** A single before-and-after difference will be dominated by technical variation unless you are running multiple baseline and follow-up draws on a reliability-corrected clock, and the provider tells you which method they use.

**Do not let a reassuring number displace something that has outcome data behind it.** A young epigenetic age is not a reason to skip a colonoscopy, a lipid panel or a blood pressure check. Those are the tests where acting on the result has been shown to change what happens to people, which is the whole standard.

The clocks will probably get there. The measurement is improving, the training targets are getting smarter, and someone will eventually run the trial that establishes whether acting on one of these numbers helps. Until that exists, what you have is an interesting measurement of something real, reported with more confidence than it has earned.

---

*Sources: Horvath S. DNA methylation age of human tissues and cell types. Genome Biol. 2013;14(10):R115. · Hannum G, et al. Genome-wide methylation profiles reveal quantitative views of human aging rates. Mol Cell. 2013;49(2):359-367. · Levine ME, et al. An epigenetic biomarker of aging for lifespan and healthspan. Aging (Albany NY). 2018;10(4):573-591. · Lu AT, et al. DNA methylation GrimAge strongly predicts lifespan and healthspan. Aging (Albany NY). 2019;11(2):303-327. · Belsky DW, et al. DunedinPACE, a DNA methylation biomarker of the pace of aging. eLife. 2022;11:e73420. · Higgins-Chen AT, et al. A computational solution for bolstering reliability of epigenetic clocks. Nat Aging. 2022;2(7):644-661. · Koncevičius K, et al. Epigenetic age oscillates during the day. Aging Cell. 2024;23(7):e14170. · Poganik JR, et al. Biological age is increased by stress and restored upon recovery. Cell Metab. 2023;35(5):807-820.*
