import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import './HeroSection.css'
import { imgChevronBtn } from './figmaHeroAssets'
import { homeAssets } from '../assets/homeAssets'

export function HeroSection() {
  const layoutBgStyle = {
    '--hero-building-url': `url("${homeAssets.heroBuilding}")`,
  } as CSSProperties

  return (
    <section className="spg-hero" aria-labelledby="hero-heading">
      <div className="spg-layout spg-hero__layout" style={layoutBgStyle}>
        <div className="spg-hero__copy">
          <div className="spg-hero__intro">
            <div className="spg-hero__headline">
              <h1 id="hero-heading" className="spg-hero__title">
                We develop real estate with purpose, performance, and community impact.
              </h1>
              <p className="spg-hero__subtitle">
                Solutions for owners, investors, and growing communities.
              </p>
            </div>

            <div className="spg-hero__actions">
              <Link to="/contact" className="spg-btn spg-btn--primary">
                <span>Get a Free Consultation</span>
                <span className="spg-btn__chevron" aria-hidden>
                  <img src={imgChevronBtn} alt="" width={8} height={5} />
                </span>
              </Link>
              <Link
                to={{ pathname: '/', hash: 'featured-work' }}
                className="spg-btn spg-btn--secondary"
              >
                Check Our Work
              </Link>
            </div>
          </div>
        </div>

        <p className="spg-hero__footnote">
          We focus on owners, homeowners, and local businesses looking for a trusted team to build,
          renovate, manage, and improve real spaces in their community.
        </p>
      </div>
    </section>
  )
}

export default HeroSection
