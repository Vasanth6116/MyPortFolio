import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { JOURNEY_ITEMS } from '../../data/journey'
import SectionHeader from '../ui/SectionHeader'

export default function Journey() {
  return (
    <section id="journey" className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        eyebrow="JOURNEY"
        title="Education &"
        accentText="Experience."
      />

      <div className="relative ml-3 border-l border-slate-800 pl-7 sm:ml-4 sm:pl-9">
        <div className="space-y-8">
          {JOURNEY_ITEMS.map((item, idx) => {
            const isExperience = item.type === 'Experience'
            const Icon = isExperience ? Briefcase : GraduationCap
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[43px] top-6 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/40 bg-[#060916] text-cyan-400 shadow-md shadow-cyan-500/15 sm:-left-[51px]">
                  <Icon className="h-4 w-4" />
                </span>

                <div className="surface-card surface-card-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                      {item.type}
                    </span>
                    <span className="rounded-full border border-slate-800 bg-slate-900/75 px-3 py-1 font-mono text-[11px] text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-cyan-300/90">
                    {item.organisation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
