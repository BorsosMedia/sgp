import { useId, useState } from 'react'
import './ui-components.css'

export type FaqItem = {
  question: string
  answer: string
}

type FAQAccordionProps = {
  items: FaqItem[]
  id?: string
  className?: string
}

export function FAQAccordion({ items, id, className }: FAQAccordionProps) {
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className={`spg-faq${className ? ` ${className}` : ''}`} id={id}>
      {items.map((item, index) => {
        const panelId = `${baseId}-panel-${index}`
        const isOpen = openIndex === index
        return (
          <div key={item.question} className="spg-faq__item">
            <button
              type="button"
              className="spg-faq__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              id={`${baseId}-trigger-${index}`}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span>{item.question}</span>
              <span className="spg-faq__icon" aria-hidden>
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <div
              className="spg-faq__panel"
              id={panelId}
              role="region"
              aria-labelledby={`${baseId}-trigger-${index}`}
              hidden={!isOpen}
            >
              {isOpen ? <p>{item.answer}</p> : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}
