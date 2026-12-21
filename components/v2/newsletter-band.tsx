import { V2NewsletterForm } from "@/components/v2/newsletter-form"

/** Dark Reference Range signup band, shared by /evidence and the plasma exchange pages. */
export function V2NewsletterBand({ source }: { source: string }) {
  return (
    <div className="v2-band">
      <div className="v2-band-inner v2-band-inner-ev">
        <div className="v2-band-news">
          <p className="v2-kicker v2-kicker-sm v2-kicker-light">The newsletter</p>
          <h2 className="v2-band-h2 v2-band-h2-lg">Reference Range</h2>
          <p className="v2-band-text v2-band-text-lg">
            New essays, grade changes and what&apos;s worth knowing in longevity evidence, once or
            twice a month. Join and read Chapter 14 of Old Blood, New Life free.
          </p>
        </div>
        <div className="v2-band-formcol">
          <V2NewsletterForm source={source} tone="dark" label="Get Reference Range" />
        </div>
      </div>
    </div>
  )
}
