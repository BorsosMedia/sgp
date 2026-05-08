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
    title: 'New Construction & Ground-Up Builds',
    body:
      'From single-family homes to multi-level residential and commercial builds, we manage every phase of new construction: from site prep and permitting through to final handoff. We partner closely with owners, investors, and architects to bring your vision to life on time and on budget.',
    bullets: [
      'Single-family and multi-unit residential builds',
      'Mixed-use and commercial new construction',
      'Project management from permit to possession',
      'Transparent timelines and budget reporting',
    ],
  },
  {
    title: 'Renovations & Property Upgrades',
    body:
      'Whether you’re upgrading a basement, refreshing a rental unit, or repositioning a property for higher-value tenants, our renovation team delivers quality results with minimal disruption.',
    bullets: [
      'Basement and bathroom renovations',
      'Kitchen remodels and interior updates',
      'Unit refreshes for rental portfolio owners',
      'Exterior upgrades and curb appeal improvements',
    ],
  },
  {
    title: 'Development & Portfolio Enhancement',
    body:
      'We help real estate investors and developers enhance the performance of their existing assets, from strategic refurbishments to full redevelopment projects. Our team understands how to maximize value across the full property lifecycle.',
    bullets: [
      'Value-add renovation planning',
      'Strategic asset repositioning',
      'Full property redevelopment',
      'Portfolio-level construction coordination',
    ],
  },
  {
    title: 'Maintenance Coordination',
    body:
      'For property owners who need reliable, ongoing maintenance without the complexity, Sentry Construction provides coordinated maintenance services backed by vetted trades and clear reporting.',
    bullets: [
      'Scheduled and reactive maintenance',
      'Contractor sourcing and supervision',
      'Repair documentation and cost tracking',
    ],
  },
] as const

const TRUST = [
  {
    title: 'Full-Service, End-to-End',
    body:
      'Coordinated execution across planning, procurement, site supervision, and close-out documentation.',
  },
  {
    title: 'Rooted in Southern Ontario',
    body:
      'Local relationships with trades and suppliers support responsiveness and accountable workmanship.',
  },
  {
    title: 'Investor-Grade Standards',
    body:
      'Budget discipline and scope control designed for owners who measure outcomes in performance and durability.',
  },
  {
    title: 'Transparent at Every Stage',
    body:
      'Clear updates and reporting so decisions stay aligned as projects evolve.',
  },
  {
    title: 'Quality That Endures',
    body:
      'Construction standards focused on long-term performance—not shortcuts that create costly surprises later.',
  },
] as const

export function SentryConstructionPage() {
  usePageMeta(
    'Real Estate Construction & Development in Ontario | Sentry Construction',
    'Sentry Construction builds residential and commercial real estate across Southern Ontario. From renovations and new builds to full-scale development projects, quality construction, on time and on budget.',
  )

  return (
    <>
      <PageHero
        title="We Don’t Just Build Structures. We Build Value."
        subtitle={
          <p>
            From basement renovations to full-scale developments, Sentry Construction delivers quality,
            accountability, and craftsmanship at every stage of the build.
          </p>
        }
        primaryCta={{ label: 'Start Your Project', to: '/contact' }}
        secondaryCta={{ label: 'Request a Build Consultation', to: '/contact' }}
      />

      <section className="spg-band-white">
        <div className="spg-layout">
          <div className="spg-prose">
            <p>
              Great construction is more than materials and labour. It’s planning, communication,
              precision, and a team that genuinely cares about the outcome. Sentry Construction brings all
              of that to every project we take on, whether it’s a kitchen renovation or a multi-unit new
              build.
            </p>
            <p>
              As part of the Sentry Group of Companies, we operate with an investor’s mindset. Every
              project we complete is built to last, to perform, and to create lasting value for the owner,
              the residents, and the surrounding community.
            </p>
          </div>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="construction-services-heading">
        <div className="spg-layout">
          <SectionHeader id="construction-services-heading" title="Construction & Development Services" />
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

      <section className="spg-band-white" aria-labelledby="construction-trust-heading">
        <div className="spg-layout">
          <SectionHeader id="construction-trust-heading" title="Why Build With Sentry?" />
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
              “Anthony and Darrin are incredibly knowledgeable about real estate investment projects of
              all scopes. Their win-win approach to securing property has been key to their success.”
            </blockquote>
            <figcaption className="spg-testimonial__cite">— Dean G., Real Estate Partner</figcaption>
          </figure>
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="construction-bottom-cta">
        <div className="spg-layout">
          <div className="spg-cta-panel">
            <h2 id="construction-bottom-cta" className="spg-cta-panel__title">
              Ready to Break Ground on Your Next Project?
            </h2>
            <p className="spg-cta-panel__copy">
              Whether you’re planning a new build, renovating an existing property, or developing your
              first investment asset, Sentry Construction is ready to build alongside you.
            </p>
            <div className="spg-cta-panel__actions">
              <Link to="/contact" className="spg-btn spg-btn--primary">
                Request a Build Consultation
              </Link>
              <Link to="/contact" className="spg-btn spg-btn--secondary">
                Contact Sentry Construction
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default SentryConstructionPage
