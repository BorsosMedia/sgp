import '../ui/ui-components.css'
import './homeSections.css'
import { homeAssets } from '../../assets/homeAssets'

const REVIEWS = [
  {
    image: homeAssets.testimonial1,
    quote:
      '“Sentry is the reason I am retired. It’s a great group of caring and knowledgeable people.”',
    cite: 'Ross & Marylou, Long-Term Investors',
  },
  {
    image: homeAssets.testimonial2,
    quote:
      '“They do a great job keeping our units filled and our tenants happy. We have financial commitments with SPG for many years now and are very satisfied.”',
    cite: 'Ross & Marylou, Long-Term Property Owners',
  },
  {
    image: homeAssets.testimonial3,
    quote:
      '“Anthony and Darrin are incredibly knowledgeable about real estate investment projects of all scopes. Their win-win approach to securing property has been key to their success.”',
    cite: 'Dean G., Real Estate Partner',
  },
  {
    image: homeAssets.testimonial4,
    quote:
      '“SPG approaches every project with professionalism and clear communication. Working with their team has made complex renovations feel manageable.”',
    cite: 'Sarah M., Multi-Unit Owner',
  },
] as const

export function HomeTestimonialsSection() {
  return (
    <section className="spg-section spg-reviews-home" aria-labelledby="reviews-heading">
      <div className="spg-layout">
        <header className="spg-reviews-home__header">
          <h2 id="reviews-heading" className="spg-reviews-home__title">
            <span className="spg-reviews-home__title-dark">Check our</span>
            <span className="spg-reviews-home__title-accent"> reviews</span>
            <span className="spg-reviews-home__title-dark">.</span>
          </h2>
          <p className="spg-reviews-home__lede">
            Real feedback from the owners, residents, partners, and communities we work with.
          </p>
        </header>
        <div className="spg-reviews-home__grid">
          {REVIEWS.map((t) => (
            <figure key={t.cite} className="spg-review-card">
              <img
                className="spg-review-card__photo"
                src={t.image}
                alt=""
                width={210}
                height={230}
              />
              <figcaption className="spg-review-card__body">
                <blockquote className="spg-review-card__quote">{t.quote}</blockquote>
                <p className="spg-review-card__cite">{t.cite}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
