import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './site-header.css'
import { homeAssets } from '../../assets/homeAssets'

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `spg-nav__link${isActive ? ' spg-nav__link--active' : ''}`

  const closeMobile = () => setMobileOpen(false)

  return (
    <header className="spg-header">
      <div className="spg-layout spg-header__layout">
        <NavLink to="/" className="spg-header__logo spg-header__logo--mark" end onClick={closeMobile}>
          <img src={homeAssets.headerLogo} alt="" width={114} height={32} />
          <span className="visually-hidden">SPG — Sentry Property Group</span>
        </NavLink>

        <nav className="spg-nav spg-nav--desktop" aria-label="Primary">
          <ul className="spg-nav__list">
            <li>
              <NavLink to="/" className={navLinkClass} end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/services/sentry-capital" className={navLinkClass}>
                Sentry Capital Partners
              </NavLink>
            </li>
            <li>
              <NavLink to="/services/sentry-living" className={navLinkClass}>
                Sentry Living
              </NavLink>
            </li>
            <li>
              <NavLink to="/services/sentry-construction" className={navLinkClass}>
                Sentry Construction
              </NavLink>
            </li>
            <li>
              <NavLink to="/about#company" className={navLinkClass}>
                About us
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={navLinkClass}>
                Contact Us
              </NavLink>
            </li>
          </ul>
        </nav>

        <NavLink to="/contact" className="spg-header__cta">
          Talk to Us
        </NavLink>

        <button
          type="button"
          className="spg-header__menu-btn"
          aria-expanded={mobileOpen}
          aria-controls="spg-mobile-nav"
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span className="visually-hidden">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
          <span className="spg-header__menu-btn-bar" aria-hidden />
        </button>
      </div>

      <div
        id="spg-mobile-nav"
        className="spg-mobile-nav"
        data-open={mobileOpen ? 'true' : 'false'}
        hidden={!mobileOpen}
      >
        <nav aria-label="Mobile primary">
          <ul className="spg-mobile-nav__list">
            <li>
              <NavLink to="/" className="spg-mobile-nav__link" onClick={closeMobile}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services/sentry-capital"
                className="spg-mobile-nav__link"
                onClick={closeMobile}
              >
                Sentry Capital Partners
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services/sentry-living"
                className="spg-mobile-nav__link"
                onClick={closeMobile}
              >
                Sentry Living
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services/sentry-construction"
                className="spg-mobile-nav__link"
                onClick={closeMobile}
              >
                Sentry Construction
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about#company"
                className="spg-mobile-nav__link"
                onClick={closeMobile}
              >
                About us
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="spg-mobile-nav__link" onClick={closeMobile}>
                Contact Us
              </NavLink>
            </li>
          </ul>
          <NavLink to="/contact" className="spg-mobile-nav__cta" onClick={closeMobile}>
            Talk to Us
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
