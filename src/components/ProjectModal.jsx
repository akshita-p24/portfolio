import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#164E4A]/45 backdrop-blur-xs"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[20px] border border-[#DCE8E4] bg-white p-6 shadow-xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE8E4] pb-5">
              <div>
                <span className="inline-block rounded-full border border-[#DCE8E4] bg-[#E5F2EE] px-3 py-1 text-xs font-semibold text-[#164E4A]">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-2xl font-bold text-[#253532]"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#687873]">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-xl border border-[#DCE8E4] bg-[#F7F7F2] p-2 text-[#687873] transition-colors hover:border-[#0F766E] hover:bg-[#E5F2EE] hover:text-[#164E4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#687873]">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                  Problem Statement
                </h4>
                <p className="mt-2">{project.details.problem}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                  Objectives
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {project.details.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#DCE8E4] bg-[#F7F7F2] p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                  System Architecture
                </h4>
                <p className="mt-2 text-[#253532]">{project.details.architecture}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                  Implementation Highlights
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {project.details.implementation.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                  Engineering Challenges
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {project.details.challenges.map((ch, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A70]" aria-hidden="true" />
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                  Results & Takeaways
                </h4>
                <p className="mt-2">{project.details.results}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#DCE8E4] bg-[#E5F2EE] px-2.5 py-1 text-xs font-medium text-[#164E4A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#DCE8E4] pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0F766E] bg-white px-4 py-2 text-sm font-semibold text-[#164E4A] transition-colors hover:bg-[#E5F2EE]/60"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#164E4A]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#164E4A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#253532]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
