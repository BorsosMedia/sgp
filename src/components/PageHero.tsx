import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './PageHero.css'
import { imgChevronBtn } from './figmaHeroAssets'

type PageHeroProps = {
  title: string
  subtitle?: ReactNode
  children?: ReactNode
  primaryCta?: { label: string; to: string }
  secondaryCta?: { label: string; to: string }
  /** Anchor target for in-page navigation (e.g. `company`). */
  sectionId?: string
}

export function PageHero({
  title,
  subtitle,
  children,
  primaryCta,
  secondaryCta,
  sectionId,
}: PageHeroProps) {
  return (
    <section
      className="spg-page-hero"
      aria-labelledby="page-hero-title"
      id={sectionId}
    >
      <div className="spg-layout spg-page-hero__layout">
        <div className="spg-page-hero__copy">
          <h1 id="page-hero-title" className="spg-page-hero__title">
            {title}
          </h1>
          {subtitle ? <div className="spg-page-hero__subtitle">{subtitle}</div> : null}
          {children ? <div className="spg-page-hero__body">{children}</div> : null}
          {primaryCta || secondaryCta ? (
            <div className="spg-page-hero__actions">
              {primaryCta ? (
                <Link to={primaryCta.to} className="spg-btn spg-btn--primary">
                  <span>{primaryCta.label}</span>
                  <span className="spg-btn__chevron" aria-hidden>
                    <img src={imgChevronBtn} alt="" width={8} height={5} />
                  </span>
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link to={secondaryCta.to} className="spg-btn spg-btn--secondary">
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
