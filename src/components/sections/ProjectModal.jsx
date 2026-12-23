import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Layers, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-400 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {project.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    project.status === 'In Progress'
                      ? 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                      : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-extrabold text-white sm:text-3xl"
              >
                {project.title}
              </h3>
            </div>

            <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-300">
              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Project Overview
                </h4>
                <p>{project.details.overview}</p>
              </div>

              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Problem Statement
                </h4>
                <p>{project.details.problemStatement}</p>
              </div>

              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Architecture Overview
                </h4>
                <p>{project.details.architecture}</p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  How It Works
                </h4>
                <ul className="space-y-2">
                  {project.details.howItWorks.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Technical Implementation
                </h4>
                <p>{project.details.technicalImplementation}</p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Key Engineering Concepts
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.details.keyConcepts.map((concept) => (
                    <span
                      key={concept}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200"
                    >
                      <Layers className="h-3 w-3" />
                      {concept}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:brightness-110"
                >
                  <FaGithub className="h-4 w-4" />
                  GitHub Repository
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-xs text-slate-400">
                  <FaGithub className="h-4 w-4" />
                  GitHub Link (Configure in src/data/projects.js)
                </span>
              )}

              {project.links.liveDemo && (
                <a
                  href={project.links.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-cyan-400/50"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
