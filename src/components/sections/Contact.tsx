import { useState, type FormEvent } from 'react'
import { Copy, Mail, MapPin, Send } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { NeonPiece } from '@/components/ui/pieces'
import { Section } from '@/components/ui/Section'
import { hasEmail, profile } from '@/data/profile'
import { showToast } from '@/lib/toast'

type Status = 'idle' | 'loading' | 'success' | 'invalid' | 'failed' | 'unconfigured'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      showToast('Email copied')
    } catch {
      showToast('Could not copy the address')
    }
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (data.get('company')) return // Honeypot: real visitors never fill this in.

    const valid =
      String(data.get('name')).trim() &&
      String(data.get('message')).trim() &&
      /^\S+@\S+\.\S+$/.test(String(data.get('email')))
    if (!valid) return setStatus('invalid')

    const endpoint = import.meta.env.VITE_FORMSPREE_ID
    if (!endpoint) return setStatus('unconfigured')

    setStatus('loading')
    try {
      const response = await fetch(`https://formspree.io/f/${endpoint}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Unable to submit')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('failed')
    }
  }

  return (
    <Section id="contact" title="Contact Me" subtitle="Got an idea, a project, or a chess game? Let's talk." glyph="k">
      <div className="contact-grid">
        <div className="contact-side">
          <div className="contact-art" aria-hidden="true">
            <div className="halo" />
            <NeonPiece type="p" className="contact-piece" />
          </div>
          <p className="availability"><i />Open to internships, collaborations and AI projects</p>
          <ul className="contact-list">
            {hasEmail && (
              <li>
                <Mail size={16} />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button className="icon-btn" onClick={copyEmail} aria-label="Copy email address"><Copy size={15} /></button>
              </li>
            )}
            <li><MapPin size={16} /><span>{profile.location}</span></li>
          </ul>
          <div className="social-row">
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><BrandIcon brand="github" width={18} height={18} /></a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BrandIcon brand="linkedin" width={18} height={18} /></a>
            <a className="icon-btn" href={profile.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><BrandIcon brand="instagram" width={18} height={18} /></a>
          </div>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          <label className="field">
            Name
            <input className="input" name="name" autoComplete="name" placeholder="Your name" required />
          </label>
          <label className="field">
            Email
            <input className="input" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label className="field wide">
            Message
            <textarea className="input" name="message" rows={5} placeholder="Tell me about your idea…" required />
          </label>
          <div className="hp" aria-hidden="true">
            <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="form-foot">
            <button className="btn btn-primary" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending…' : 'Send message'}<Send size={16} />
            </button>
            {status === 'success' && <p className="form-status is-success" role="status">Message sent. I'll get back to you soon.</p>}
            {status === 'invalid' && <p className="form-status" role="alert">Please fill in your name, a valid email and a message.</p>}
            {status === 'failed' && <p className="form-status" role="alert">Something went wrong sending that. Please try again in a moment.</p>}
            {status === 'unconfigured' && (
              <p className="form-status" role="alert">
                The form isn't connected yet, so nothing was sent. Please reach out on LinkedIn instead.
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  )
}
