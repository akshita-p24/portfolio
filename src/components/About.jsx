import { motion } from 'framer-motion';
import { Briefcase, FolderGit2, GraduationCap, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  GraduationCap,
  Briefcase,
  FolderGit2,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="bg-[#F7F7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Background & Engineering Focus"
          description="Combining Computer Science fundamentals with hands-on experience in AI/ML, full-stack systems, and geospatial technology."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main Introduction Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="card-layered relative overflow-hidden rounded-[20px] border border-[#DCE8E4] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0F766E] card-layered-hover sm:p-8 lg:col-span-7"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-[#0F766E]" />
            <h3 className="text-xl font-bold text-[#253532]">
              {ABOUT_CONTENT.headline}
            </h3>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#687873]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* 2x2 Highlight Cards (with 1 featured Deep Emerald card for visual contrast) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_CONTENT.highlights.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Sparkles;
              const isFeatured = idx === 1; // Internship Experience featured card

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={`group flex h-full flex-col justify-between rounded-[18px] border p-5 transition-all duration-300 hover:-translate-y-1.5 card-layered card-layered-hover ${
                    isFeatured
                      ? 'border-[#164E4A] bg-[#164E4A] text-white hover:border-[#0F766E]'
                      : 'border-[#DCE8E4] bg-white text-[#253532] hover:border-[#164E4A]'
                  }`}
                >
                  <div>
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                        isFeatured
                          ? 'bg-white/15 text-[#D49A70]'
                          : 'bg-[#E5F2EE] text-[#0F766E]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p
                      className={`mt-4 text-xs font-semibold uppercase tracking-wider ${
                        isFeatured ? 'text-[#E5F2EE]/80' : 'text-[#687873]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p
                      className={`mt-1 text-base font-bold ${
                        isFeatured ? 'text-white' : 'text-[#253532]'
                      }`}
                    >
                      {item.value}
                    </p>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isFeatured ? 'text-[#E5F2EE]/90' : 'text-[#687873]'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
