import { Link } from 'react-router-dom'
import '../components/PageHero.css'
import '../components/HeroSection.css'
import '../components/ui/ui-components.css'
import '../pages/inner-pages.css'
import '../components/home/homeSections.css'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { usePageMeta } from '../hooks/usePageMeta'

const SERVICE_CARDS = [
  {
    title: 'Sentry Capital Partners',
    body:
      'Private real estate opportunities built on local expertise, transparent partnerships, and long-term value across Southern Ontario.',
    to: '/services/sentry-capital',
  },
  {
    title: 'Sentry Living',
    body:
      'Full-service residential property management with responsive communication, maintenance coordination, and transparent reporting.',
    to: '/services/sentry-living',
  },
  {
    title: 'Sentry Construction',
    body:
      'Construction and development execution—from renovations and upgrades to new builds and coordinated portfolio maintenance.',
    to: '/services/sentry-construction',
  },
] as const

const WHY_CARDS = [
  {
    title: 'Local expertise',
    body:
      'Decades of experience across Southwestern Ontario markets helps us plan thoughtfully and execute confidently.',
  },
  {
    title: 'Transparent partnerships',
    body:
      'Clear expectations, candid communication, and aligned incentives across investors, owners, and community stakeholders.',
  },
  {
    title: 'Community impact',
    body:
      'Projects are designed to strengthen neighbourhoods by revitalizing properties and supporting long-term growth.',
  },
  {
    title: 'End-to-end execution',
    body:
      'One coordinated team across planning, development, construction, management, and investment strategy.',
  },
] as const

export function ServicesPage() {
  usePageMeta(
    'Real Estate Services | Sentry Property Group',
    'Explore Sentry Capital Partners, Sentry Living property management, and Sentry Construction — integrated real estate services built around long-term value.',
  )

  return (
    <>
      <PageHero
        title="Real Estate Services Built Around Long-Term Value"
        subtitle={
          <p>
            From private investment opportunities to property management and construction, Sentry
            brings every stage of real estate together under one experienced, community-focused team.
          </p>
        }
      />

      <section className="spg-band-white" aria-labelledby="services-overview-cards">
        <div className="spg-layout">
          <h2 id="services-overview-cards" className="visually-hidden">
            Sentry services
          </h2>
          <div className="spg-grid-3">
            {SERVICE_CARDS.map((s) => (
              <article key={s.title} className="spg-card-feature">
                <h3 className="spg-card-feature__title">{s.title}</h3>
                <p className="spg-card-feature__body">{s.body}</p>
                <p style={{ marginTop: 14 }}>
                  <Link to={s.to} className="spg-services__link">
                    <span>Learn more</span>
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="how-we-work-heading">
        <div className="spg-layout">
          <SectionHeader
            id="how-we-work-heading"
            title="How we work"
            description={
              <p>
                Sentry integrates planning, development, construction, management, and investment
                strategy so decisions stay aligned from acquisition through long-term operations.
                Instead of handing projects across disconnected vendors, our team coordinates each
                milestone with clear accountability—supporting better timelines, stronger outcomes,
                and a consistent experience for owners, residents, and investors.
              </p>
            }
          />
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="why-sentry-heading">
        <div className="spg-layout">
          <SectionHeader
            id="why-sentry-heading"
            title="Why work with Sentry"
            align="center"
          />
          <div className="spg-grid-4">
            {WHY_CARDS.map((c) => (
              <article key={c.title} className="spg-card-feature">
                <h3 className="spg-card-feature__title">{c.title}</h3>
                <p className="spg-card-feature__body">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="services-final-cta">
        <div className="spg-layout">
          <div className="spg-cta-panel">
            <h2 id="services-final-cta" className="spg-cta-panel__title">
              Ready to explore what’s possible?
            </h2>
            <p className="spg-cta-panel__copy">
              Whether you’re evaluating an investment, planning construction work, or looking for
              dependable management support, the Sentry team is ready to listen.
            </p>
            <div className="spg-cta-panel__actions">
              <Link to="/contact" className="spg-btn spg-btn--primary">
                Book a Call
              </Link>
              <Link to="/about" className="spg-btn spg-btn--secondary">
                About Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ServicesPage
