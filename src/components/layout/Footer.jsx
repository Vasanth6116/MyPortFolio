import { ArrowUp, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { PROFILE } from '../../data/profile'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#050814]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <span className="font-semibold text-white">{PROFILE.name}</span>
          <span className="text-slate-600">·</span>
          <span className="font-mono text-xs text-cyan-400">{PROFILE.brandText}</span>
          <span className="text-slate-600">·</span>
          <span>&copy; {year}</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <FaGithub className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <FaLinkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            aria-label="Email"
            className="rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  )
}
