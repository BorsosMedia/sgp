import './PartnerLogoMarks.css'

import stripe from '../assets/partners/svg/stripe.svg'
import mastercard from '../assets/partners/svg/mastercard.svg'
import wix from '../assets/partners/svg/wix.svg'
import slack from '../assets/partners/svg/slack.svg'
import ethereum from '../assets/partners/svg/ethereum.svg'
import apple from '../assets/partners/svg/apple.svg'
import airbnb from '../assets/partners/svg/airbnb.svg'
import amazon from '../assets/partners/svg/amazon.svg'
import visa from '../assets/partners/svg/visa.svg'
import google from '../assets/partners/svg/google.svg'

const PARTNER_MARKS = [
  { src: stripe, label: 'Stripe' },
  { src: mastercard, label: 'Mastercard' },
  { src: wix, label: 'Wix' },
  { src: slack, label: 'Slack' },
  { src: ethereum, label: 'Ethereum' },
  { src: apple, label: 'Apple' },
  { src: airbnb, label: 'Airbnb' },
  { src: amazon, label: 'Amazon' },
  { src: visa, label: 'Visa' },
  { src: google, label: 'Google' },
] as const

export function PartnerLogoSequence() {
  return (
    <>
      {PARTNER_MARKS.map(({ src, label }) => (
        <div key={label} className="spg-partner-svg" role="img" aria-label={label}>
          <img src={src} alt="" className="spg-partner-svg__img" decoding="async" />
        </div>
      ))}
    </>
  )
}
