import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import '../components/HomePage.css'
import HeroSection from '../components/HeroSection'
import PartnerLogoStrip from '../components/PartnerLogoStrip'
import { CommunityImpactSection } from '../components/home/CommunityImpactSection'
import { FeaturedWorkSection } from '../components/home/FeaturedWorkSection'
import { HomeFaqSection } from '../components/home/HomeFaqSection'
import { HomeServicesDetailed } from '../components/home/HomeServicesDetailed'
import { HomeTestimonialsSection } from '../components/home/HomeTestimonialsSection'
import { TeamVideoSection } from '../components/home/TeamVideoSection'
import { usePageMeta } from '../hooks/usePageMeta'

export function HomePage() {
  const location = useLocation()

  usePageMeta(
    'Sentry Property Group | Development, Management & Investment',
    'Sentry Property Group creates thoughtful real estate solutions across Southwestern Ontario — development, construction, property management, and investment partnerships.',
  )

  useEffect(() => {
    const scrollToId = (id: string) => {
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
    if (location.hash === '#community-impact') scrollToId('community-impact')
    if (location.hash === '#featured-work') scrollToId('featured-work')
  }, [location.hash, location.pathname])

  return (
    <>
      <div className="spg-hero-page">
        <HeroSection />
      </div>
      <PartnerLogoStrip />
      <CommunityImpactSection />
      <FeaturedWorkSection />
      <HomeServicesDetailed />
      <TeamVideoSection />
      <HomeTestimonialsSection />
      <HomeFaqSection />
    </>
  )
}

export default HomePage
