import { useState } from 'react'
import { Mail, Github, Linkedin, Instagram, Send, CheckCircle2, RotateCcw, ArrowUpRight, Copy, Check, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data.js'
import Reveal from './Reveal.jsx'

const WEB3FORMS_ACCESS_KEY = 'ca23c0f6-1f48-467b-88ee-f0a13f46d7ad'

const empty = { name: '', email: '', subject: '', message: '' }

const validate = (v) => {
  const e = {}
  if (v.name.trim().length < 2)       e.name    = 'Name must be at least 2 characters.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email   = 'Enter a valid email address.'
  if (v.subject.trim().length < 3)    e.subject  = 'Subject must be at least 3 characters.'
  if (v.message.trim().length < 10)   e.message  = 'Message must be at least 10 characters.'
  return e
}

const fields = [
  { key: 'name',    type: 'text',  label: 'Name',    placeholder: 'Your full name',         autoComplete: 'name' },
  { key: 'email',   type: 'email', label: 'Email',   placeholder: 'you@example.com',        autoComplete: 'email' },
  { key: 'subject', type: 'text',  label: 'Subject', placeholder: 'What is this about?',    autoComplete: 'off' },
]

export default function Contact() {
  const [v, setV]                 = useState(empty)
  const [err, setErr]             = useState({})
  const [sending, setSending]     = useState(false)
  const [sendError, setSendError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied]       = useState(false)

  const set = (k) => (e) => {
    setV((prev) => ({ ...prev, [k]: e.target.value }))
    if (err[k]) setErr((prev) => ({ ...prev, [k]: undefined }))
    if (sendError) setSendError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    const er = validate(v)
    setErr(er)
    setSendError('')
    if (Object.keys(er).length) return

    setSending(true)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: v.name.trim(),
          email: v.email.trim(),
          subject: `Portfolio Contact: ${v.subject.trim()}`,
          message: v.message.trim(),
          from_name: v.name.trim(),
          replyto: v.email.trim(),
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success !== true) {
        throw new Error(data.message || 'Could not send your message. Please try again or email directly.')
      }

      setSubmitted(true)
      setV(empty)
    } catch (error) {
      setSendError(error?.message || 'Network error while sending. Please try again or use Email Me.')
    } finally {
      setSending(false)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const reset = () => {
    setSubmitted(false)
    setErr({})
    setSendError('')
  }

  const links = [
    { Icon: Mail,      label: profile.email, sub: 'Send an email directly', href: `mailto:${profile.email}`, external: false, show: true },
    { Icon: Github,    label: 'GitHub',      sub: 'github.com/SmeetVyas',   href: profile.github,            external: true,  show: true },
    { Icon: Linkedin,  label: 'LinkedIn',    sub: 'Connect on LinkedIn',    href: profile.linkedin,          external: true,  show: profile.linkedin  !== '#' },
    { Icon: Instagram, label: 'Instagram',   sub: 'Follow on Instagram',    href: profile.instagram,         external: true,  show: profile.instagram !== '#' },
  ].filter((l) => l.show)

  return (
    <section id="contact" className="section">
      <div className="wrap contact-grid">

        {/* ── Left column ── */}
        <Reveal>
          <span className="section-label">Get in touch</span>
          <h2 className="title">Let's Build Something Great Together.</h2>
          <p className="big sm">
            I'm open to developer internships, collaborative projects, and learning
            opportunities. Let's connect!
          </p>

          <div className="row connect-actions">
            <a className="btn btn-sm" href={`mailto:${profile.email}`}>
              <Mail size={15} /> Email Me
            </a>
            <button type="button" className="btn btn-sm btn-ghost" onClick={copyEmail}>
              {copied ? <><Check size={15} /> Copied!</> : <><Copy size={15} /> Copy Email</>}
            </button>
          </div>

          <ul className="clinks">
            {links.map(({ Icon, label, sub, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="clink-card"
                >
                  <span className="clink-icon"><Icon size={17} /></span>
                  <span className="clink-text">
                    <span className="clink-label">{label}</span>
                    <span className="clink-sub">{sub}</span>
                  </span>
                  <ArrowUpRight size={15} className="clink-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* ── Right column — form / success ── */}
        <Reveal delay={0.1}>
          <AnimatePresence mode="wait">

            {/* ── Success state (shown ONLY after confirmed API delivery) ── */}
            {submitted ? (
              <motion.div
                key="success"
                className="card form-success-card center"
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <div className="success-icon-wrap">
                  <CheckCircle2 size={40} className="accent-green" />
                </div>
                <h3 className="success-title">Message Sent!</h3>
                <p className="muted">
                  Thanks for reaching out! Your message has been sent to{' '}
                  <strong>{profile.email}</strong> and I'll get back to you soon.
                </p>
                <button className="btn btn-ghost btn-sm" type="button" onClick={reset}>
                  <RotateCcw size={14} /> Send another message
                </button>
              </motion.div>
            ) : (

              /* ── Form state ── */
              <motion.form
                key="form"
                className="card form"
                onSubmit={submit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="form-heading">Send me a message</p>

                {fields.map(({ key, type, label, placeholder, autoComplete }) => (
                  <label key={key}>
                    {label}
                    <input
                      value={v[key]}
                      onChange={set(key)}
                      type={type}
                      placeholder={placeholder}
                      aria-invalid={!!err[key]}
                      autoComplete={autoComplete}
                      disabled={sending}
                    />
                    {err[key] && (
                      <span className="err" role="alert">{err[key]}</span>
                    )}
                  </label>
                ))}

                <label>
                  Message
                  <textarea
                    rows="5"
                    value={v.message}
                    onChange={set('message')}
                    placeholder="Tell me about your project or opportunity…"
                    aria-invalid={!!err.message}
                    disabled={sending}
                  />
                  {err.message && (
                    <span className="err" role="alert">{err.message}</span>
                  )}
                </label>

                {sendError && (
                  <div className="form-error-banner" role="alert">
                    <AlertCircle size={16} className="form-error-icon" />
                    <div>
                      <p>{sendError}</p>
                      <a href={`mailto:${profile.email}`} className="form-error-link">
                        Or email {profile.email} directly
                      </a>
                    </div>
                  </div>
                )}

                <button className="btn" type="submit" disabled={sending}>
                  {sending ? (
                    <><span className="spinner" aria-hidden="true" /> Sending…</>
                  ) : (
                    <><Send size={15} /> Send Message</>
                  )}
                </button>

                <p className="muted small">
                  Messages are delivered directly to {profile.email}.
                </p>
              </motion.form>
            )}

          </AnimatePresence>
        </Reveal>

      </div>
    </section>
  )
}
