import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, ExternalLink, Eye, Github, Mountain, Waves } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import ProjectModal from './ProjectModal';

const ICON_MAP = {
  Bot,
  Mountain,
  Waves,
};

function ProjectThumbnail({ project, isFeatured, onOpen }) {
  const Icon = ICON_MAP[project.accentIcon] || Bot;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View details for ${project.title}`}
      className={`relative flex h-52 w-full cursor-pointer items-center justify-center overflow-hidden border-b px-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F766E] ${
        isFeatured
          ? 'border-[#164E4A] bg-[#164E4A]'
          : 'border-[#DCE8E4] bg-[#E5F2EE]/70'
      }`}
    >
      {/* Architectural Grid Pattern */}
      <svg
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full ${
          isFeatured ? 'text-white/10' : 'text-[#0F766E]/10'
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${project.id}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
      </svg>

      {/* Top Corner Badge */}
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
            isFeatured
              ? 'bg-white/15 text-[#E5F2EE]'
              : 'border border-[#DCE8E4] bg-white text-[#164E4A]'
          }`}
        >
          {project.category}
        </span>
        {isFeatured && (
          <span className="rounded-full bg-[#D49A70] px-2.5 py-1 text-[11px] font-bold text-[#253532]">
            Featured
          </span>
        )}
      </div>

      {/* Center Icon Visual */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-110 ${
            isFeatured
              ? 'border border-white/20 bg-white/10 text-[#D49A70]'
              : 'border border-[#DCE8E4] bg-white text-[#0F766E]'
          }`}
        >
          <Icon className="h-8 w-8" aria-hidden="true" />
        </div>
      </div>

      {/* Hover Reveal Prompt */}
      <div
        className={`absolute bottom-3 right-4 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 translate-y-1 ${
          isFeatured
            ? 'bg-white text-[#164E4A]'
            : 'bg-[#164E4A] text-white'
        }`}
      >
        <span>View Project</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </div>
    </button>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="border-y border-[#DCE8E4] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected Engineering & AI Projects"
          description="End-to-end systems spanning Agentic AI operations, landslide early warning, and satellite-based flood monitoring."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const isFeatured = idx === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group card-layered card-layered-hover flex h-full flex-col overflow-hidden rounded-[20px] border border-[#DCE8E4] bg-[#F7F7F2]/50 transition-all duration-300 hover:-translate-y-2 hover:border-[#164E4A] hover:bg-white"
              >
                <ProjectThumbnail
                  project={project}
                  isFeatured={isFeatured}
                  onOpen={() => setSelectedProject(project)}
                />

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-[#253532] transition-colors duration-200 group-hover:text-[#0F766E]">
                    {project.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#687873]">
                    <p>
                      <span className="font-semibold text-[#253532]">Problem: </span>
                      {project.problemStatement}
                    </p>
                    <p>
                      <span className="font-semibold text-[#253532]">Solution: </span>
                      {project.solutionOverview}
                    </p>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#DCE8E4] bg-[#E5F2EE] px-2.5 py-1 text-xs font-medium text-[#164E4A] transition-colors duration-200 hover:bg-[#0F766E] hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-[#DCE8E4] pt-4 mt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#164E4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE8E4] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#253532] transition-colors duration-200 hover:border-[#0F766E] hover:text-[#0F766E]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE8E4] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#164E4A] transition-colors duration-200 hover:border-[#0F766E] hover:bg-[#E5F2EE]/60"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
