import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { PROFILE } from '../../data/profile'
import SectionHeader from '../ui/SectionHeader'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot spam field
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [feedback, setFeedback] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus('error')
      setFeedback('Please fill in all required fields.')
      return
    }

    setStatus('loading')
    setFeedback('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message.')
      }

      setStatus('success')
      setFeedback(data.message || 'Your message has been sent successfully!')
      setForm(INITIAL_FORM)
    } catch (err) {
      setStatus('error')
      setFeedback(
        err.message ||
          'Unable to reach the contact service right now. Please try again or email directly.'
      )
    }
  }

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        eyebrow={PROFILE.contact.eyebrow}
        title="Let's"
        accentText="Connect."
        subtitle={PROFILE.contact.intro}
      />

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
        >
          <div className="space-y-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400">
              Direct Channels
            </h3>

            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
              <span className="truncate">{PROFILE.contact.email}</span>
            </a>

            <div className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5 text-sm text-slate-300">
              <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>{PROFILE.contact.mobile}</span>
            </div>

            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <FaGithub className="h-4 w-4 shrink-0 text-cyan-400" />
              <span className="truncate">github.com/Vasanth6116</span>
            </a>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <FaLinkedin className="h-4 w-4 shrink-0 text-cyan-400" />
              <span className="truncate">linkedin.com/in/vasanth-jp-4877a83a5</span>
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="surface-card rounded-2xl p-6 sm:p-7"
        >
          {/* Honeypot field for basic spam protection */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={form.subject}
              onChange={handleChange}
              placeholder="Internship / Collaboration / Project"
              className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or opportunity..."
              className="w-full resize-none rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60"
            />
          </div>

          {status !== 'idle' && feedback && (
            <div
              className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium ${
                status === 'success'
                  ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border border-rose-500/30 bg-rose-500/10 text-rose-300'
              }`}
            >
              {status === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  )
}
