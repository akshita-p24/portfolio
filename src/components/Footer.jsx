import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DCE8E4] bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-[#253532]">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 text-xs text-[#687873]">
            {PERSONAL_INFO.shortTagline}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#687873] transition-colors hover:text-[#0F766E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-[#DCE8E4] p-2 text-[#687873] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-[#DCE8E4] p-2 text-[#687873] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="rounded-xl border border-[#DCE8E4] p-2 text-[#687873] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-[#E5F2EE] px-4 pt-6 text-center text-xs text-[#687873] sm:px-6 lg:px-8">
        © {currentYear} {PERSONAL_INFO.name}. Built with React, Vite, and Tailwind CSS.
      </div>
    </footer>
  );
}
