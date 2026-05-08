import '../components/PageHero.css'
import '../components/ui/ui-components.css'
import '../pages/inner-pages.css'
import { SectionHeader } from '../components/ui/SectionHeader'
import { ContactForm } from '../components/ui/ContactForm'
import { FAQAccordion } from '../components/ui/FAQAccordion'
import { usePageMeta } from '../hooks/usePageMeta'

const CONTACT_CARDS = [
  {
    title: 'Book a Call',
    body:
      'Schedule time with the Sentry team to discuss goals, timelines, and the best path forward.',
  },
  {
    title: 'Discuss a Property',
    body:
      'Share details about a building, portfolio need, or revitalization opportunity—we’ll help you evaluate options.',
  },
  {
    title: 'Explore Investment Opportunities',
    body:
      'Learn how private real estate opportunities are structured and whether they fit your objectives.',
  },
  {
    title: 'Start a Construction Project',
    body:
      'From renovations to new builds, get aligned on scope, budget, and delivery expectations early.',
  },
] as const

const FAQ_PREVIEW = [
  {
    question: 'What services does Sentry provide?',
    answer:
      'Sentry provides real estate development, construction, property management, asset management, and private investment opportunities.',
  },
  {
    question: 'Does Sentry offer investment opportunities?',
    answer:
      'Yes. Sentry offers professionally managed private real estate investment opportunities for qualified investors.',
  },
  {
    question: 'Can I contact Sentry about property management or construction?',
    answer:
      'Yes. Use the contact form to tell us what you need, and the right member of the Sentry team will follow up.',
  },
] as const

export function ContactPage() {
  usePageMeta(
    'Contact Us | Sentry Property Group',
    'Contact Sentry Property Group for investment opportunities, property management, construction, or general inquiries across Southwestern Ontario.',
  )

  return (
    <>
      <section
        className="spg-band-white spg-contact-split"
        id="contact-form"
        aria-labelledby="page-hero-title"
      >
        <div className="spg-layout">
          <div className="spg-contact-split__grid">
            <div className="spg-contact-split__intro">
              <h1 id="page-hero-title" className="spg-page-hero__title">
                We’re Here to Answer Your Questions
              </h1>
              <div className="spg-page-hero__subtitle">
                <p>
                  Have a property, project, investment opportunity, or management need you’d like to
                  talk through? Reach out to the Sentry team.
                </p>
              </div>
            </div>
            <div className="spg-contact-split__form">
              <SectionHeader id="contact-form-heading" title="Send us a message" />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="contact-cards-heading">
        <div className="spg-layout">
          <h2 id="contact-cards-heading" className="visually-hidden">
            Ways to connect
          </h2>
          <div className="spg-contact-cards">
            {CONTACT_CARDS.map((c) => (
              <article key={c.title} className="spg-contact-card">
                <h3 className="spg-contact-card__title">{c.title}</h3>
                <p className="spg-contact-card__copy">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="service-area-heading">
        <div className="spg-layout">
          <SectionHeader
            id="service-area-heading"
            align="center"
            title="Serving Southwestern Ontario"
            description={
              <p>Sentry works with owners, investors, residents, and communities across Southwestern Ontario.</p>
            }
          />
        </div>
      </section>

      <section className="spg-band-light" aria-labelledby="contact-faq-heading">
        <div className="spg-layout">
          <SectionHeader id="contact-faq-heading" title="Quick answers" align="center" />
          <FAQAccordion items={[...FAQ_PREVIEW]} />
        </div>
      </section>

      <section className="spg-band-white" aria-labelledby="contact-final-cta">
        <div className="spg-layout">
          <div className="spg-cta-panel">
            <h2 id="contact-final-cta" className="spg-cta-panel__title">
              Ready to start the conversation?
            </h2>
            <div className="spg-cta-panel__actions">
              <a href="#contact-form" className="spg-btn spg-btn--primary">
                Book a Call
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
