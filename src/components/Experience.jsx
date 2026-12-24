import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="bg-[#F7F7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Internships"
          title="Research & Industry Internships"
          description="Practical experience building Agentic AI applications and geospatial machine learning pipelines."
        />

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group card-layered card-layered-hover relative overflow-hidden rounded-[20px] border border-[#DCE8E4] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#164E4A] sm:p-8"
            >
              {/* Subtle top accent bar */}
              <div
                className={`absolute inset-x-0 top-0 h-1 transition-colors duration-300 ${
                  idx === 0 ? 'bg-[#0F766E]' : 'bg-[#D49A70]'
                }`}
              />

              <div className="flex flex-col justify-between gap-4 border-b border-[#E5F2EE] pb-5 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  {/* Organization Logo Container */}
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#164E4A] font-display text-sm font-bold text-white shadow-xs transition-transform duration-300 group-hover:scale-105"
                  >
                    {exp.logoLabel}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-bold text-[#253532] sm:text-xl">
                        {exp.role}
                      </h3>
                      <span className="rounded-full border border-[#DCE8E4] bg-[#E5F2EE] px-2.5 py-0.5 text-xs font-semibold text-[#164E4A]">
                        {exp.type}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-semibold text-[#0F766E]">
                      {exp.organization}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 text-xs font-medium text-[#687873] md:flex-col md:items-end md:gap-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>{exp.duration}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#D49A70]" aria-hidden="true" />
                    <span>{exp.location}</span>
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#687873] sm:text-base">
                {exp.summary}
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                    Key Responsibilities
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#687873]">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#164E4A]">
                    Contributions & Outcomes
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#687873]">
                    {exp.outcomes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <ArrowUpRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A70]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E5F2EE] pt-5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#DCE8E4] bg-[#E5F2EE] px-2.5 py-1 text-xs font-medium text-[#164E4A] transition-colors duration-200 hover:bg-[#0F766E] hover:text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
