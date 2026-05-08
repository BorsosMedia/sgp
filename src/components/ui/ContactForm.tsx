import { type FormEvent, useState } from 'react'
import './ui-components.css'

const INTEREST_OPTIONS = [
  'Investment Opportunities',
  'Property Management',
  'Construction',
  'General Inquiry',
] as const

export function ContactForm() {
  const [interest, setInterest] = useState<string>(INTEREST_OPTIONS[3])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO: Wire this form to your backend, CRM, or form service (e.g. Formspree, HubSpot, custom API).
  }

  return (
    <form className="spg-contact-form" onSubmit={handleSubmit} noValidate>
      <div className="spg-contact-form__grid">
        <div className="spg-field">
          <label className="spg-field__label" htmlFor="contact-first-name">
            First name
          </label>
          <input
            className="spg-field__input"
            id="contact-first-name"
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
          />
        </div>
        <div className="spg-field">
          <label className="spg-field__label" htmlFor="contact-last-name">
            Last name
          </label>
          <input
            className="spg-field__input"
            id="contact-last-name"
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
          />
        </div>
        <div className="spg-field">
          <label className="spg-field__label" htmlFor="contact-email">
            Email
          </label>
          <input
            className="spg-field__input"
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="spg-field">
          <label className="spg-field__label" htmlFor="contact-phone">
            Phone
          </label>
          <input
            className="spg-field__input"
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>
        <fieldset className="spg-field spg-field--full spg-fieldset">
          <legend className="spg-fieldset__legend">I’m interested in</legend>
          <div className="spg-radio-group">
            {INTEREST_OPTIONS.map((opt) => (
              <label key={opt} className="spg-radio">
                <input
                  type="radio"
                  name="interest"
                  value={opt}
                  checked={interest === opt}
                  onChange={() => setInterest(opt)}
                />
                {opt}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="spg-field spg-field--full">
          <label className="spg-field__label" htmlFor="contact-message">
            Message
          </label>
          <textarea
            className="spg-field__textarea"
            id="contact-message"
            name="message"
            rows={5}
            required
          />
        </div>
      </div>
      <div style={{ marginTop: 20 }}>
        <button type="submit" className="spg-btn spg-btn--primary">
          Submit Inquiry
        </button>
      </div>
    </form>
  )
}
