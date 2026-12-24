import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Database,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="border-y border-[#DCE8E4] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core Engineering & AI Capabilities"
          description="Organized across languages, full-stack frameworks, applied AI/ML workflows, databases, and developer tooling."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.32, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group card-layered card-layered-hover flex h-full flex-col rounded-[18px] border border-[#DCE8E4] bg-[#F7F7F2]/65 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#164E4A] hover:bg-white"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5F2EE] text-[#0F766E] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0F766E] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#253532]">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#DCE8E4] bg-[#E5F2EE] px-3 py-1.5 text-xs font-medium text-[#164E4A] transition-colors duration-200 hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
