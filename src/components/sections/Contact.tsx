import { useEffect, useState, type FormEvent } from 'react'
import { Copy, Send } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Section } from '@/components/ui/Section'
import { Toast } from '@/components/ui/Toast'
import { profile } from '@/data/profile'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])
  const copyEmail = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true) } catch { setStatus('error') } }
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (data.get('company')) return
    if (!String(data.get('name')).trim() || !String(data.get('message')).trim() || !/^\S+@\S+\.\S+$/.test(String(data.get('email')))) { setStatus('error'); return }
    setStatus('loading')
    const endpoint = import.meta.env.VITE_FORMSPREE_ID
    if (!endpoint) { setStatus('success'); form.reset(); return }
    try {
      const response = await fetch(`https://formspree.io/f/${endpoint}`, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error('Unable to submit')
      setStatus('success'); form.reset()
    } catch { setStatus('error') }
  }
  return <Section id="contact" label="// 07 · contact" title="Got an idea, a project, or a chess game? Let's talk.">
    <div className="contact-grid">
      <div className="contact-info"><div className="availability mono"><i /> Open to internships, collaborations and AI projects</div><button className="email-button" onClick={copyEmail}><span>{profile.email}</span><Copy size={16} /></button><div className="social-row"><a href={profile.github} aria-label="GitHub"><BrandIcon brand="github" width={18} height={18} /></a><a href={profile.linkedin} aria-label="LinkedIn"><BrandIcon brand="linkedin" width={18} height={18} /></a><a href={profile.instagramUrl} aria-label="Instagram"><BrandIcon brand="instagram" width={18} height={18} /></a></div></div>
      <form className="contact-form" onSubmit={submit} noValidate>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Message<textarea name="message" rows={5} required /></label>
        <div className="honeypot" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
        <button className="primary-button" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending...' : 'Send message'}<Send size={16} /></button>
        {status === 'success' && <p className="form-status success" role="status">Message sent. I'll get back to you soon.</p>}
        {status === 'error' && <p className="form-status" role="alert">Please check the fields and try again.</p>}
      </form>
    </div>
    {copied && <Toast message="Email copied" />}
  </Section>
}
