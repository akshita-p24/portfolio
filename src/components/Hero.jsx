import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, MapPin, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#DCE8E4] bg-[#F7F7F2] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8E4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#164E4A] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#D49A70]" aria-hidden="true" />
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#253532] sm:text-5xl lg:text-[3.2rem] lg:leading-[1.12]">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-3 text-base font-semibold text-[#0F766E] sm:text-lg">
              {PERSONAL_INFO.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#687873] sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#164E4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-[#164E4A]/25 bg-white px-5 py-3 text-sm font-semibold text-[#164E4A] shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E] hover:bg-[#E5F2EE]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links & Location */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-[#DCE8E4] pt-6">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Akshita Pator GitHub Profile"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE8E4] bg-white px-3.5 py-2 text-sm font-medium text-[#253532] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0F766E] hover:text-[#0F766E]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Akshita Pator LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE8E4] bg-white px-3.5 py-2 text-sm font-medium text-[#253532] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0F766E] hover:text-[#0F766E]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span className="inline-flex items-center gap-1.5 pl-1 text-sm text-[#687873]">
                <MapPin className="h-4 w-4 text-[#D49A70]" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Profile Card with Deep Emerald Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="card-layered overflow-hidden rounded-[20px] border border-[#DCE8E4] bg-white transition-all duration-300 hover:-translate-y-1.5 card-layered-hover">
              <div className="h-1.5 w-full bg-[#0F766E]" />
              <div className="p-5 sm:p-6">
                <div className="relative overflow-hidden rounded-2xl border border-[#DCE8E4] bg-[#E5F2EE]/50 aspect-[4/4.1]">
                  {!imgError ? (
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt="Portrait of Akshita Pator"
                      className="h-full w-full object-cover object-top"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#E5F2EE] p-6 text-center">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#164E4A] text-2xl font-bold text-white">
                        {PERSONAL_INFO.initials}
                      </span>
                      <p className="mt-3 text-sm font-medium text-[#164E4A]">
                        Profile Photo Placeholder
                      </p>
                      <p className="mt-1 text-xs text-[#687873]">
                        Replace public/profile.jpeg with your headshot
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Dark Emerald Contrast Snapshot */}
              <div className="bg-[#164E4A] px-6 py-5 text-white">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E5F2EE]">
                    Recruiter Snapshot
                  </span>
                  <span className="rounded-full bg-[#D49A70] px-2.5 py-0.5 text-xs font-bold text-[#253532]">
                    CGPA 8.56
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2 text-sm text-[#E5F2EE]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A70]" aria-hidden="true" />
                    <span>B.Tech CSE at Dhemaji Engineering College</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A70]" aria-hidden="true" />
                    <span>Research Intern at IIT Guwahati (GeoAI & ML)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A70]" aria-hidden="true" />
                    <span>Infosys Springboard 7.0 Intern (Agentic AI)</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
