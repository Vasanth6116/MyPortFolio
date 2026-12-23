import { motion } from 'framer-motion'
import podiumPhoto from '../../assets/images/podium.jpg'
import { PROFILE } from '../../data/profile'
import SectionHeader from '../ui/SectionHeader'

export default function About() {
  const { about } = PROFILE

  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        eyebrow={about.eyebrow}
        title="About"
        accentText="Me."
      />

      <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="space-y-5"
        >
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-slate-300 sm:text-[17px]"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-2">
            <div className="surface-card inline-flex items-center gap-4 rounded-2xl p-3 pr-5">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-cyan-400/30">
                <img
                  src={podiumPhoto}
                  alt="Vasanth JP at SASTRA University podium"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  SASTRA Deemed University
                </p>
                <p className="text-xs text-slate-400">
                  B.Tech Information Technology · Backend &amp; AI Systems
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="surface-card rounded-2xl p-6 sm:p-7"
        >
          <h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
            Quick Facts
          </h3>
          <div className="divide-y divide-slate-800/80">
            {about.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="text-sm text-slate-400">{fact.label}</span>
                <span
                  className={`text-sm font-semibold ${
                    fact.isStatus ? 'text-emerald-400' : 'text-white'
                  }`}
                >
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
