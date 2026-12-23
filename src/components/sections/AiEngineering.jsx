import { motion } from 'framer-motion'
import { Bot, Cpu, DatabaseZap, SearchCode } from 'lucide-react'
import { AI_PILLARS } from '../../data/journey'
import SectionHeader from '../ui/SectionHeader'

const PILLAR_ICONS = {
  rag: DatabaseZap,
  'hybrid-ir': SearchCode,
  agentic: Bot,
  llm: Cpu,
}

export default function AiEngineering() {
  return (
    <section id="ai" className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        eyebrow="AI ENGINEERING"
        title="AI"
        accentText="Engineering."
        subtitle="Practical architectures for grounded retrieval, hybrid search, and multi-agent orchestration."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {AI_PILLARS.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[pillar.id] || Cpu
          return (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="surface-card surface-card-hover rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  {pillar.badge}
                </span>
              </div>

              <ul className="space-y-2.5">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-slate-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
