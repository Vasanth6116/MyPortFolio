import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, accentText, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="mb-12"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-7 bg-cyan-400/70" />
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}{' '}
        {accentText && <span className="gradient-text-primary">{accentText}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-slate-400">{subtitle}</p>
      )}
    </motion.div>
  )
}
