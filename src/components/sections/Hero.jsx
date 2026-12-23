import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import podiumPhoto from '../../assets/images/podium.jpg'
import { PROFILE } from '../../data/profile'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 mx-auto flex min-h-[calc(100vh-76px)] max-w-6xl flex-col justify-center px-5 pb-12 pt-10 sm:px-8 lg:pt-14"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.9fr]">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate-700/70 bg-slate-900/70 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {PROFILE.availability}
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="block">{PROFILE.firstName}</span>
            <span className="gradient-text-primary block">{PROFILE.lastName}</span>
          </h1>

          <p className="mt-3 text-sm font-medium text-cyan-300/90 sm:text-base">
            {PROFILE.headline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PROFILE.heroIntroParts.map((part, idx) =>
              part.highlight ? (
                <span key={idx} className="font-semibold text-white">
                  {part.text}
                </span>
              ) : (
                <span key={idx}>{part.text}</span>
              )
            )}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
            {PROFILE.specializations.map((item, idx) => (
              <span key={item} className="flex items-center gap-2.5">
                {idx > 0 && <span className="text-slate-600">•</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-200 hover:border-cyan-400/50 hover:text-white active:scale-[0.98]"
            >
              Download Resume
              <Download className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Circular Portrait + Highlights */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="flex flex-col items-center"
        >
          <div className="relative flex items-center justify-center">
            {/* Ambient Glow */}
            <div
              className="absolute inset-0 rounded-full opacity-45 blur-2xl"
              style={{
                background:
                  'linear-gradient(135deg, rgba(34,211,238,0.45), rgba(59,130,246,0.35), rgba(168,85,247,0.4))',
              }}
            />
            {/* Orbital Dashed Ring */}
            <div className="animate-spin-slow pointer-events-none absolute -inset-4 rounded-full border border-dashed border-cyan-400/25" />

            {/* Gradient Border Frame */}
            <div className="group relative h-56 w-56 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 p-[3px] shadow-2xl shadow-cyan-500/20 sm:h-64 sm:w-64">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#060916]">
                <img
                  src={podiumPhoto}
                  alt="Vasanth JP speaking at a podium"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* 4 Compact Highlight Cards */}
          <div className="mt-8 grid w-full max-w-md grid-cols-2 gap-3">
            {PROFILE.highlights.map((item) => (
              <div
                key={item.label}
                className="surface-card surface-card-hover rounded-xl px-4 py-3 text-center"
              >
                <span className="font-mono text-sm font-bold text-cyan-400">
                  {item.value}
                </span>{' '}
                <span className="text-xs font-medium text-slate-300">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-12 hidden flex-col items-center gap-2 lg:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
          SCROLL
        </span>
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex h-8 w-5 justify-center rounded-full border border-slate-700/80 p-1.5"
        >
          <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-cyan-400" />
        </a>
      </div>
    </section>
  )
}
