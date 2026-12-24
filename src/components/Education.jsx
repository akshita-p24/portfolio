import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="bg-[#F7F7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          description="Consistent academic performance across Computer Science & Engineering and foundational STEM education."
        />

        <div className="relative space-y-6 pl-6 before:absolute before:left-2.5 before:top-2 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-[#DCE8E4] sm:pl-8">
          {EDUCATION.map((edu, idx) => {
            const isCurrent = edu.status === 'Current';
            return (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group card-layered card-layered-hover relative rounded-[18px] border border-[#DCE8E4] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#164E4A]"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[1.92rem] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white shadow-2xs sm:-left-[2.42rem] ${
                    isCurrent ? 'bg-[#0F766E]' : 'bg-[#E5F2EE]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isCurrent ? 'bg-[#D49A70]' : 'bg-[#164E4A]'
                    }`}
                  />
                </span>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5F2EE] text-[#0F766E] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0F766E] group-hover:text-white sm:flex">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#253532]">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#0F766E]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isCurrent
                          ? 'bg-[#164E4A] text-white'
                          : 'border border-[#DCE8E4] bg-[#E5F2EE] text-[#164E4A]'
                      }`}
                    >
                      {edu.score}
                    </span>
                    <span className="text-xs font-medium text-[#687873]">
                      {edu.period}
                    </span>
                  </div>
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-[#E5F2EE] pt-4 text-sm text-[#687873]">
                    {edu.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D49A70]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
