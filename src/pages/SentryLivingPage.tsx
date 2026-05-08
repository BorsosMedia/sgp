import { Link } from 'react-router-dom'
import '../components/PageHero.css'
import '../components/HeroSection.css'
import '../components/ui/ui-components.css'
import '../components/home/homeSections.css'
import '../pages/inner-pages.css'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { usePageMeta } from '../hooks/usePageMeta'

const OFFERINGS = [
  {
    title: 'Resident Relations & Leasing',
    body:
      'We attract and retain quality tenants through responsive communication, thorough screening, and professional onboarding. From listing to lease signing to renewals: we manage the full resident lifecycle.',
    bullets: [
      'Tenant screening and placement',
      'Lease preparation and renewals',
      'Resident onboarding and ongoing communications',
      'Move-in/move-out coordination',
    ],
  },
  {
    title: 'Maintenance & Repairs',
    body:
      'Issues get resolved quickly, transparently, and cost-effectively. Residents submit requests online, our team coordinates the work, and you receive clear reporting from start to finish.',
    bullets: [
      '24/7 maintenance response',
      'Online repair request portal',
      'Vetted local contractor network',
      'Transparent maintenance tracking and reporting',
    ],
  },
  {
    title: 'Financial Reporting & Rent Collection',
    body:
      'Stay on top of your investment performance with clean, consistent financial reporting. Automated rent collection reduces missed payments and keeps your cash flow predictable.',
    bullets: [
      'Automated rent collection and payment processing',
      'Monthly owner statements',
      'Expense tracking and reporting',
      'Year-end financial summaries',
    ],
  },
  {
    title: 'Renovations & Property Upgrades',
    body:
      'When your property needs more than maintenance, we coordinate renovations and capital improvements designed to increase value, reduce vacancy, and improve resident retention.',
    bullets: [
      'Renovation planning and contractor coordination',
      'Budget oversight and progress reporting',
      'Value-add upgrade recommendations',
    ],
  },
] as const

const TRUST = [
  {
    title: 'Local Market Expertise',
    body:
      'Practical knowledge of Southwestern Ontario rental dynamics helps pricing, leasing, and maintenance decisions stay grounded.',
  },
  {
    title: 'Modern Systems, Real Convenience',
    body:
      'Online workflows for residents and owners reduce friction while keeping communication organized.',
  },
  {
    title: 'Full Transparency, Always',
    body:
      'Clear reporting and proactive updates so you always understand performance and next steps.',
  },
  {
    title: 'A Partner, Not Just a Vendor',
    body:
      'We align around outcomes—occupancy, retention, and long-term asset health—not checkbox tasks.',
  },
] as const

export function SentryLivingPage() {
  usePageMeta(
    'Residential Property Management in Ontario | Sentry Living',
    'Sentry Living provides full-service residential property management across Southern Ontario. From tenant relations and maintenance to rent collection and reporting, we handle it all.',
  )

  return (
    <>
      <PageHero
        title="Property Management That Works as Hard as You Do"
        subtitle={
          <p>
            Full-service residential management for property owners who want results, without the
            day-to-day hassle.
          </p>
        }
        primaryCta={{ label: 'Get a Free Management Consultation', to: '/contact' }}
        secondaryCta={{ label: 'See How We Manage Your Property', to: '/services' }}
      />

      <section className="spg-band-white">
        <div className="spg-layout">
          <div className="spg-prose">
            <p>
              Owning rental property should build your wealth, not drain your time. Sentry Living takes
              the complexity out of property ownership, handling everything from resident screening and
              lease renewals to maintenance coordination and financial reporting, so you can focus on
              what matters most.
            </p>
            <p>
              Whether you own a single-family rental or a multi-unit building, our team brings the
              systems, the experience, and the care to keep your property performing at its best, month
              after month.
            </p>
          </div>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="living-services-heading">
        <div className="spg-layout">
          <SectionHeader
            id="living-services-heading"
            title="Everything Your Property Needs. Nothing You Don’t."
          />
          <div className="spg-grid-2">
            {OFFERINGS.map((item) => (
              <article key={item.title} className="spg-card-service-detail">
                <h3 className="spg-card-service-detail__title">{item.title}</h3>
                <p className="spg-card-service-detail__lede">{item.body}</p>
                <ul className="spg-card-service-detail__list">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="living-trust-heading">
        <div className="spg-layout">
          <SectionHeader id="living-trust-heading" title="Property Management You Can Actually Trust" />
          <div className="spg-grid-4">
            {TRUST.map((t) => (
              <article key={t.title} className="spg-card-feature">
                <h3 className="spg-card-feature__title">{t.title}</h3>
                <p className="spg-card-feature__body">{t.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="spg-band-light">
        <div className="spg-layout">
          <figure className="spg-testimonial">
            <blockquote className="spg-testimonial__quote">
              “They do a great job keeping our units filled and our tenants happy. We have financial
              commitments with SPG for many years now and are very satisfied.”
            </blockquote>
            <figcaption className="spg-testimonial__cite">
              — Ross & Marylou, Long-Term Property Owners
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="living-bottom-cta">
        <div className="spg-layout">
          <div className="spg-cta-panel">
            <h2 id="living-bottom-cta" className="spg-cta-panel__title">
              Let Us Take Property Management Off Your Plate
            </h2>
            <p className="spg-cta-panel__copy">
              You invested in real estate to build wealth, not to manage midnight maintenance calls.
              Let Sentry Living handle the details while you focus on the bigger picture.
            </p>
            <div className="spg-cta-panel__actions">
              <Link to="/contact" className="spg-btn spg-btn--primary">
                Request a Free Consultation
              </Link>
              <Link to="/contact" className="spg-btn spg-btn--secondary">
                Contact Sentry Living
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default SentryLivingPage
