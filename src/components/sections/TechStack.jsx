import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Compass,
  Cpu,
  Database,
  FileText,
  GitMerge,
  Layers,
  Network,
  Plug,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'
import {
  SiC,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
} from 'react-icons/si'
import { FaCss3Alt, FaJava } from 'react-icons/fa6'
import { VscVscode } from 'react-icons/vsc'
import { SKILL_CATEGORIES } from '../../data/skills'
import SectionHeader from '../ui/SectionHeader'

const ICON_MAP = {
  mongodb: SiMongodb,
  express: SiExpress,
  react: SiReact,
  nodejs: SiNodedotjs,
  html5: SiHtml5,
  css3: FaCss3Alt,
  javascript: SiJavascript,
  python: SiPython,
  c: SiC,
  cpp: SiCplusplus,
  java: FaJava,
  mysql: SiMysql,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  docker: SiDocker,
  vscode: VscVscode,
  langchain: SiLangchain,
  gemini: SiGooglegemini,
  api: Plug,
  plug: Plug,
  shield: ShieldCheck,
  layers: Layers,
  alert: AlertTriangle,
  sparkles: Sparkles,
  workflow: Workflow,
  terminal: Terminal,
  cpu: Cpu,
  network: Network,
  database: Database,
  search: Search,
  gitmerge: GitMerge,
  compass: Compass,
  filetext: FileText,
  vector: Cpu,
  cicd: Workflow,
}

export default function TechStack() {
  return (
    <section id="stack" className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        eyebrow="TECHNICAL STACK"
        title="Technologies &"
        accentText="Tools."
        subtitle="Core backend, information retrieval, and AI engineering technologies I build with."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.04 }}
            className="surface-card surface-card-hover flex flex-col rounded-2xl p-6"
          >
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {category.items.map((item) => {
                const Icon = ICON_MAP[item.icon] || Cpu
                return (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>{item.name}</span>
                  </span>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
