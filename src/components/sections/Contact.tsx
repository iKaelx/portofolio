import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Copy, Send } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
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
    <Section id="contact" index="07" label="Contact" title="Got an idea, a project, or a chess game? Let's talk.">
      <div className="contact-grid">
        <div>
          <p className="availability"><i />Open to internships, collaborations and AI projects</p>

          {hasEmail && (
            <div className="email-line">
              <a className="email-text" href={`mailto:${profile.email}`}>{profile.email}</a>
              <button className="tool-btn is-outlined" onClick={copyEmail} aria-label="Copy email address">
                <Copy size={16} />
              </button>
            </div>
          )}

          <div className="contact-socials">
            <a className="inline-link" href={profile.github} target="_blank" rel="noreferrer">
              <BrandIcon brand="github" width={16} height={16} />GitHub<ArrowUpRight size={14} />
            </a>
            <a className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <BrandIcon brand="linkedin" width={16} height={16} />LinkedIn<ArrowUpRight size={14} />
            </a>
            <a className="inline-link" href={profile.instagramUrl} target="_blank" rel="noreferrer">
              <BrandIcon brand="instagram" width={16} height={16} />Instagram<ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          <label className="field">
            Name
            <input className="input" name="name" autoComplete="name" required />
          </label>
          <label className="field">
            Email
            <input className="input" name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field wide">
            Message
            <textarea className="input" name="message" rows={5} required />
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
