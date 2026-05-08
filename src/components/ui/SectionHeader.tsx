import type { ReactNode } from 'react'
import './ui-components.css'

type SectionHeaderProps = {
  title: string
  description?: ReactNode
  eyebrow?: string
  align?: 'left' | 'center'
  id?: string
}

export function SectionHeader({
  title,
  description,
  eyebrow,
  align = 'left',
  id,
}: SectionHeaderProps) {
  return (
    <header
      className={`spg-section-header spg-span-full${align === 'center' ? ' spg-section-header--center' : ''}`}
    >
      {eyebrow ? <p className="spg-section-header__eyebrow">{eyebrow}</p> : null}
      <h2 className="spg-section-header__title" id={id}>
        {title}
      </h2>
      {description ? (
        <div className="spg-section-header__description">{description}</div>
      ) : null}
    </header>
  )
}
