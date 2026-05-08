import '../ui/ui-components.css'
import './homeSections.css'
import { homeAssets } from '../../assets/homeAssets'

const PILLARS = [
  {
    icon: homeAssets.pillarIcon1,
    title: 'Local Expertise',
    body:
      'Rooted in Southwestern Ontario with a practical understanding of the communities we serve.',
  },
  {
    icon: homeAssets.pillarIcon2,
    title: 'Full-Service Development',
    body:
      'From acquisition and planning to construction and management, every stage is handled with care.',
  },
  {
    icon: homeAssets.pillarIcon3,
    title: 'Property Management',
    body:
      'Responsive, scalable support for residential, commercial, mixed-use, and condo properties.',
  },
  {
    icon: homeAssets.pillarIcon4,
    title: 'Sustainable Growth',
    body:
      'Projects are built to create long-term value for owners, residents, investors, and communities.',
  },
] as const

export function CommunityImpactSection() {
  return (
    <section className="spg-community" id="community-impact" aria-labelledby="community-impact-heading">
      <div className="spg-layout">
        <h2 id="community-impact-heading" className="spg-community__heading">
          <span className="spg-community__title-line spg-community__title-line--dark">
            At Sentry, we’re not just building properties.
          </span>
          <span className="spg-community__title-line spg-community__title-line--muted">
            We’re helping strengthen the places people call home.
          </span>
        </h2>
        <div className="spg-community__grid">
          {PILLARS.map((p) => (
            <article key={p.title} className="spg-community__card">
              <img src={p.icon} alt="" className="spg-community__icon" width={66} height={66} />
              <h3 className="spg-community__card-title">{p.title}</h3>
              <p className="spg-community__card-body">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
