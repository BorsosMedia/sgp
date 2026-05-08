import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import '../HeroSection.css'

type ButtonProps = {
  variant?: 'primary' | 'secondary'
  to?: string
  href?: string
  children: ReactNode
  className?: string
  type?: 'button' | 'submit'
}

/**
 * Primary action control — uses existing `.spg-btn` styles from the Home design system.
 */
export function Button({
  variant = 'primary',
  to,
  href,
  children,
  className = '',
  type = 'button',
}: ButtonProps) {
  const cls = `spg-btn spg-btn--${variant}${className ? ` ${className}` : ''}`

  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={cls}>
      {children}
    </button>
  )
}
