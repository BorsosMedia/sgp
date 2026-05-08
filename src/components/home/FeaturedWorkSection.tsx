import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import '../ui/ui-components.css'
import './homeSections.css'
import { homeAssets } from '../../assets/homeAssets'

const OntarioWorkMap = lazy(() =>
  import('./OntarioWorkMap').then((m) => ({ default: m.OntarioWorkMap })),
)

const PROJECTS = [
  {
    headline: 'Condo Remodel',
    category: 'Renovation',
    year: '2025',
    image: homeAssets.portfolio1,
    alt: 'Renovated condominium interior with refined finishes.',
    locationLabel: 'Toronto, Ontario',
  },
  {
    headline: 'Commercial Revitalization',
    category: 'Mixed-Use',
    year: '2025',
    image: homeAssets.portfolio2,
    alt: 'Mixed-use commercial building revitalization.',
    locationLabel: 'Ottawa, Ontario',
  },
  {
    headline: 'Residential Development',
    category: 'Community Housing',
    year: '2025',
    image: homeAssets.portfolio3,
    alt: 'Residential development and community housing project.',
    locationLabel: 'Hamilton, Ontario',
  },
] as const

/** Pick the project card whose vertical center is closest to a focal line (reading position). */
function getActiveProjectIndex(cards: HTMLElement[]): number {
  if (!cards.length) return 0
  const vh = window.innerHeight
  const focalY = vh * 0.42
  let bestIdx = 0
  let bestDist = Infinity

  cards.forEach((el, i) => {
    const r = el.getBoundingClientRect()
    if (r.bottom <= 0 || r.top >= vh) return
    const cy = r.top + r.height / 2
    const dist = Math.abs(cy - focalY)
    if (dist < bestDist) {
      bestDist = dist
      bestIdx = i
    }
  })

  return bestIdx
}

export function FeaturedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeLocation = PROJECTS[activeIndex]?.locationLabel ?? PROJECTS[0].locationLabel

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    let raf = 0

    const tick = () => {
      const cards = [...root.querySelectorAll<HTMLElement>('[data-work-card]')]
      setActiveIndex(getActiveProjectIndex(cards))
    }

    const schedule = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        tick()
      })
    }

    tick()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="spg-home-work"
      id="featured-work"
      aria-labelledby="featured-work-heading"
    >
      <div className="spg-home-work__ambient" aria-hidden />
      <div className="spg-layout spg-home-work__layout">
        <header className="spg-home-work__intro">
          <h2 id="featured-work-heading" className="spg-home-work__title">
            <span className="spg-home-work__title-line spg-home-work__title-line--white">
              Spaces built with purpose.
            </span>
            <span className="spg-home-work__title-line spg-home-work__title-line--muted">
              Properties managed with care.
            </span>
          </h2>
          <p className="spg-home-work__description">
            A closer look at the projects, renovations, and community spaces shaped by Sentry.
          </p>
        </header>

        <div className="spg-home-work__split">
          <div className="spg-home-work__cards">
            {PROJECTS.map((p) => (
              <article key={p.headline} className="spg-home-work-card" data-work-card>
                <div className="spg-home-work-card__meta">
                  <p className="spg-home-work-card__headline">{p.headline}</p>
                  <div className="spg-home-work-card__row">
                    <span>{p.category}</span>
                    <span>{p.year}</span>
                  </div>
                </div>
                <div className="spg-home-work-card__media">
                  <img src={p.image} alt={p.alt} className="spg-home-work-card__img" loading="lazy" />
                </div>
              </article>
            ))}
          </div>
          <aside className="spg-home-work__map-aside" aria-label="Project region in Ontario">
            <div className="spg-home-work__map-sticky">
              <div className="spg-home-work__map-frame">
                <Suspense
                  fallback={
                    <div className="spg-home-work-map spg-home-work-map--skeleton" aria-hidden />
                  }
                >
                  <OntarioWorkMap activeIndex={activeIndex} />
                </Suspense>
              </div>
              <p className="spg-home-work__map-caption" aria-live="polite">
                {activeLocation}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
