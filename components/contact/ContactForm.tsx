'use client'

import { useState, FormEvent } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'ok'>('idle')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('ok')
    ;(e.target as HTMLFormElement).reset()
    setTimeout(() => setStatus('idle'), 5000)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <h3>Send Us a Message</h3>
      <div className="form-row">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required placeholder="Your full name" />
      </div>
      <div className="form-row">
        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" type="tel" required placeholder="+20 ..." />
      </div>
      <div className="form-row">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required placeholder="you@example.com" />
      </div>
      <div className="form-row">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} placeholder="How can we help?" />
      </div>
      <button className="btn btn-gold" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
        Send Message
      </button>
      {status === 'ok' && (
        <div className="form-msg show ok" role="alert">
          Thank you! We&apos;ll get back to you soon.
        </div>
      )}
    </form>
  )
}
