import { Link } from 'react-router-dom'
import '../components/PageHero.css'
import '../components/HeroSection.css'
import '../components/ui/ui-components.css'
import '../pages/inner-pages.css'
import { PageHero } from '../components/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { usePageMeta } from '../hooks/usePageMeta'

const BELIEFS = [
  {
    title: 'Purposeful Development',
    body:
      'Projects are planned with intent—balancing feasibility, community benefit, and durable long-term performance.',
  },
  {
    title: 'Transparent Partnerships',
    body:
      'We prefer clarity over jargon: aligned incentives, candid updates, and measurable milestones.',
  },
  {
    title: 'Local Market Knowledge',
    body:
      'Southwestern Ontario is our home base—relationships and market insight inform smarter decisions.',
  },
  {
    title: 'Long-Term Value',
    body:
      'We build and manage with the horizon in mind—for owners, residents, investors, and neighbours.',
  },
] as const

export function AboutPage() {
  usePageMeta(
    'About Us | Sentry Property Group',
    'Learn how Sentry Property Group combines development, construction, property management, and investment strategy to strengthen communities across Southwestern Ontario.',
  )

  return (
    <>
      <PageHero
        sectionId="company"
        title="Built on Local Expertise, Long-Term Thinking, and Community Impact"
        subtitle={
          <p>
            Sentry Property Group brings development, construction, property management, and investment
            strategy together to create real estate solutions that strengthen communities across
            Southwestern Ontario.
          </p>
        }
      />

      <section className="spg-band-white" aria-labelledby="our-story-heading">
        <div className="spg-layout">
          <SectionHeader id="our-story-heading" title="Our Story" />
          <div className="spg-prose spg-prose--wide">
            <p>
              Sentry was created to help owners, investors, residents, and communities get more from
              real estate. By combining practical development experience with hands-on management and a
              community-first mindset, we transform properties into lasting assets.
            </p>
          </div>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="beliefs-heading">
        <div className="spg-layout">
          <SectionHeader id="beliefs-heading" title="What We Believe" align="center" />
          <div className="spg-grid-4">
            {BELIEFS.map((b) => (
              <article key={b.title} className="spg-card-feature">
                <h3 className="spg-card-feature__title">{b.title}</h3>
                <p className="spg-card-feature__body">{b.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="integrated-heading">
        <div className="spg-layout">
          <SectionHeader id="integrated-heading" title="Our Integrated Approach" />
          <div className="spg-prose spg-prose--wide">
            <p>
              From acquisition and planning to construction, management, and investment partnerships,
              Sentry brings each stage of real estate together under one coordinated team. This
              integrated approach creates better communication, stronger execution, and more consistent
              long-term value.
            </p>
          </div>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="community-heading">
        <div className="spg-layout">
          <SectionHeader id="community-heading" title="Community Commitment" />
          <div className="spg-prose spg-prose--wide">
            <p>
              Sentry focuses on revitalizing aging, underused, and high-potential properties in ways that
              benefit residents, owners, investors, and local communities.
            </p>
          </div>
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="team-heading">
        <div className="spg-layout">
          <SectionHeader
            id="team-heading"
            align="center"
            title="Meet the people behind Sentry."
            description={
              <p>
                Our team brings care, experience, and follow-through to every project, property, and
                partnership.
              </p>
            }
          />
          <p
            className="spg-prose spg-prose--wide spg-span-full"
            style={{ marginInline: 'auto', textAlign: 'center' }}
          >
            Interested in joining us or working together? Reach out and tell us what you’re building—we’d
            love to connect.
          </p>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="about-final-cta">
        <div className="spg-layout">
          <div className="spg-cta-panel">
            <h2 id="about-final-cta" className="spg-cta-panel__title">
              Let’s talk about what we can build together.
            </h2>
            <div className="spg-cta-panel__actions">
              <Link to="/contact" className="spg-btn spg-btn--primary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
