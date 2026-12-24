import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATIONS_AND_PROGRAMS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-y border-[#DCE8E4] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications & Programs"
          title="Programs, Outreach & Verified Credentials"
          description="Technical internship tracks, research programs, and outreach initiatives."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS_AND_PROGRAMS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group card-layered card-layered-hover flex h-full flex-col justify-between rounded-[18px] border border-[#DCE8E4] bg-[#F7F7F2]/65 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#164E4A] hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F2EE] text-[#0F766E] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0F766E] group-hover:text-white">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-[#DCE8E4] bg-[#E5F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#164E4A]">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#253532]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#0F766E]">
                  {item.issuer}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#687873]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
