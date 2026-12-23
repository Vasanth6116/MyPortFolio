import { motion } from 'framer-motion'
import { Award, GitBranch, Users } from 'lucide-react'
import { LEADERSHIP_ITEMS } from '../../data/journey'
import SectionHeader from '../ui/SectionHeader'

const ICONS = {
  'hyrup-lead': GitBranch,
  'cultural-ops': Users,
  nptel: Award,
}

export default function Leadership() {
  return (
    <section id="leadership" className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <SectionHeader
        eyebrow="LEADERSHIP & ACHIEVEMENTS"
        title="Leadership &"
        accentText="Achievements."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {LEADERSHIP_ITEMS.map((item, idx) => {
          const Icon = ICONS[item.id] || Award
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  {item.badge && (
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-cyan-400">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
