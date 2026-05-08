import { Link } from 'react-router-dom'
import '../ui/ui-components.css'
import './homeSections.css'
import { FAQAccordion } from '../ui/FAQAccordion'
import { homeAssets } from '../../assets/homeAssets'

const FAQ_ITEMS = [
  {
    question: 'What is Sentry Group of Companies?',
    answer:
      'Sentry Group of Companies is a real estate development and property management firm based in Scotland, Ontario, specializing in revitalizing aging and underutilized properties across Southwestern Ontario. We create modern residential, commercial, and mixed-use developments that strengthen communities and deliver long-term value.',
  },
  {
    question: 'What services does Sentry Property Group provide?',
    answer:
      'Sentry Property Group offers end-to-end real estate services, including property acquisition, development planning, construction management, asset management, and private real estate investment opportunities.',
  },
  {
    question: 'What types of real estate projects does Sentry develop?',
    answer:
      'We develop residential communities, commercial properties, mixed-use developments, and revitalization projects that modernize historical and underperforming properties throughout Ontario.',
  },
  {
    question: 'Does Sentry Property Group offer investment opportunities?',
    answer:
      'Yes. We provide fully managed private real estate investment opportunities designed to generate strong long-term returns through strategic development and professional asset management.',
  },
  {
    question: 'Why choose Sentry Group of Companies?',
    answer:
      'Sentry combines decades of real estate expertise with a community-focused approach. Our in-house team manages every stage of development to deliver high-quality projects, sustainable growth, and exceptional value for investors, businesses, and residents alike.',
  },
] as const

export function HomeFaqSection() {
  return (
    <section className="spg-faq-hero" aria-labelledby="faq-hero-heading">
      <div className="spg-faq-hero__bg">
        <img src={homeAssets.faqCrane} alt="" className="spg-faq-hero__photo" />
        <div className="spg-faq-hero__overlay" aria-hidden />
      </div>
      <div className="spg-layout spg-faq-hero__layout">
        <div className="spg-faq-hero__panel">
          <h2 id="faq-hero-heading" className="spg-faq-hero__title">
            We are here to answer your questions.
          </h2>
          <FAQAccordion items={[...FAQ_ITEMS]} className="spg-faq--on-photo" />
          <div className="spg-faq-hero__cta-wrap">
            <Link to="/contact" className="spg-btn spg-btn--primary spg-faq-hero__cta">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
