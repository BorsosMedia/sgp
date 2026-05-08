import { Link } from 'react-router-dom'
import '../components/PageHero.css'
import '../components/HeroSection.css'
import '../components/ui/ui-components.css'
import '../components/home/homeSections.css'
import '../pages/inner-pages.css'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { usePageMeta } from '../hooks/usePageMeta'

const SERVICE_OFFERINGS = [
  {
    title: 'Multifamily & Mixed-Use Properties',
    body:
      'Access a diversified portfolio of residential and commercial real estate assets, from purpose-built rental buildings to strategically repositioned properties that generate strong returns and create real community impact.',
  },
  {
    title: 'New Developments & Value-Add Acquisitions',
    body:
      'We identify and act on high-potential opportunities others overlook, combining fresh development projects with smart refurbishment plays to maximize returns across market cycles.',
  },
  {
    title: 'Investor-First Approach',
    body:
      'Whether you’re deploying capital for the first time or adding to an established portfolio, we structure investment offerings around your goals, timeline, and risk tolerance. Clear reporting. Regular updates. No surprises.',
  },
  {
    title: 'End-to-End Management',
    body:
      'From acquisition to asset management, our vertically integrated team handles every detail, so your capital works harder without demanding more of your time.',
  },
] as const

const TRUST = [
  {
    title: 'Proven Local Strategy',
    body:
      'Hyper-local underwriting and execution focused on markets we know deeply across Southern Ontario.',
  },
  {
    title: 'Transparent from Day One',
    body:
      'Straightforward communication and reporting designed to keep investors informed at every milestone.',
  },
  {
    title: 'Community Creates Value',
    body:
      'Projects aim to strengthen neighbourhoods while targeting durable demand and long-term performance.',
  },
  {
    title: 'Diversified Portfolio Exposure',
    body:
      'Thoughtfully curated opportunities spanning multifamily and mixed-use strategies aligned with investor objectives.',
  },
] as const

export function SentryCapitalPage() {
  usePageMeta(
    'Private Real Estate Investment Opportunities in Ontario | Sentry Capital Partners',
    'Sentry Capital Partners offers accredited investors access to private multifamily and mixed-use real estate opportunities in Southern Ontario. Build wealth through community-driven developments.',
  )

  return (
    <>
      <PageHero
        title="Invest Where Communities Grow"
        subtitle={
          <p>
            Private real estate opportunities built on local expertise, transparent partnerships, and
            long-term value.
          </p>
        }
        primaryCta={{ label: 'Explore Investment Opportunities', to: '/contact' }}
        secondaryCta={{ label: 'Book a Consultation', to: '/contact' }}
      />

      <section className="spg-band-white">
        <div className="spg-layout">
          <div className="spg-prose">
            <p>
              Sentry Capital Partners connects accredited investors with private real estate
              opportunities across Southern Ontario: from multifamily residential properties to mixed-use
              developments designed to revitalize communities and generate consistent, above-average
              returns.
            </p>
            <p>
              We don’t just find deals. We design them, finance them, and manage them from start to
              finish. Our hyper-local strategy means we know the markets we invest in, the communities we
              build in, and the partners we work with, giving you confidence at every stage of the
              investment lifecycle.
            </p>
          </div>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="capital-services-heading">
        <div className="spg-layout">
          <SectionHeader
            id="capital-services-heading"
            title="Private Investment Opportunities, Professionally Managed"
          />
          <div className="spg-grid-2">
            {SERVICE_OFFERINGS.map((item) => (
              <article key={item.title} className="spg-card-service-detail">
                <h3 className="spg-card-service-detail__title">{item.title}</h3>
                <p className="spg-card-service-detail__lede">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="capital-trust-heading">
        <div className="spg-layout">
          <SectionHeader id="capital-trust-heading" title="Why Investors Choose Sentry Capital" />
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
              “Sentry is the reason I am retired. It’s a great group of caring and knowledgeable people.”
            </blockquote>
            <figcaption className="spg-testimonial__cite">
              — Ross & Marylou, Long-Term Investors
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="capital-bottom-cta">
        <div className="spg-layout">
          <div className="spg-cta-panel">
            <h2 id="capital-bottom-cta" className="spg-cta-panel__title">
              Ready to Build Wealth Through Real Estate?
            </h2>
            <p className="spg-cta-panel__copy">
              Whether you’re looking for your first private investment or expanding a diversified
              portfolio, Sentry Capital Partners is ready to show you what’s possible. Let’s talk about
              what’s right for you.
            </p>
            <div className="spg-cta-panel__actions">
              <Link to="/contact" className="spg-btn spg-btn--primary">
                Request a Consultation
              </Link>
              <Link to="/services" className="spg-btn spg-btn--secondary">
                Learn More About Our Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default SentryCapitalPage
