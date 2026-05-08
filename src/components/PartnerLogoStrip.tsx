import './PartnerLogoStrip.css'
import { PartnerLogoSequence } from './PartnerLogoMarks'

/** Home 2 proof row — static aligned strip (matches Figma “Parters” frame). */
export function PartnerLogoStrip() {
  return (
    <section className="spg-logo-strip" aria-label="Trusted partner logos">
      <div className="spg-layout spg-logo-strip__layout">
        <div className="spg-logo-strip__row">
          <PartnerLogoSequence />
        </div>
      </div>
      <p className="visually-hidden">
        Trusted by Stripe, Mastercard, Wix, Slack, Ethereum, Apple, Airbnb, Amazon, Visa, and
        Google.
      </p>
    </section>
  )
}

export default PartnerLogoStrip
