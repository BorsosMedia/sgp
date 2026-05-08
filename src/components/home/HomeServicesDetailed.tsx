import '../ui/ui-components.css'
import './homeSections.css'

const SERVICES = [
  {
    eyebrow: 'For homeowners and small commercial spaces',
    title: 'Contracting & Renovations',
    body:
      'From home additions and whole-home updates to small commercial renovations, Sentry helps transform spaces into places that work better for the people using them.',
    bullets: [
      'Home renovations',
      'Additions',
      'Small commercial renovations',
      'Interior and exterior upgrades',
      'Project planning and coordination',
    ],
  },
  {
    eyebrow: 'For multi-unit properties, condos, and growing portfolios',
    title: 'Property Management',
    body:
      'For multi-unit buildings, condos, and larger portfolios, Sentry provides flexible property management support built around each property’s needs.',
    bullets: [
      'Multi-unit rental management',
      'Condo management',
      'Maintenance coordination',
      'Tenant communication',
      'Accounting and reporting',
      '24/7 service options',
    ],
  },
  {
    eyebrow: 'For long-term growth opportunities',
    title: 'Investment Partnerships',
    body:
      'For select investors, Sentry offers professionally managed real estate opportunities backed by careful planning, practical development experience, and long-term asset management.',
    bullets: [
      'Private real estate opportunities',
      'Development-backed strategies',
      'Asset management',
      'Community-focused growth',
      'Long-term value creation',
    ],
    footnote:
      'SPG also works with select partners on real estate opportunities that support long-term community growth and sustainable property development.',
  },
] as const

export function HomeServicesDetailed() {
  return (
    <section className="spg-section spg-section--muted" aria-labelledby="home-services-heading">
      <div className="spg-layout">
        <h2 id="home-services-heading" className="spg-home-svc__page-title">
          Services created around better opportunities.
        </h2>
        <div className="spg-home-svc__grid">
          {SERVICES.map((s) => (
            <article key={s.title} className="spg-home-svc__col">
              <p className="spg-home-svc__eyebrow">{s.eyebrow}</p>
              <h3 className="spg-home-svc__title">{s.title}</h3>
              <p className="spg-home-svc__body">{s.body}</p>
              <ul className="spg-home-svc__list">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {'footnote' in s && s.footnote ? (
                <p className="spg-home-svc__footnote">{s.footnote}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
