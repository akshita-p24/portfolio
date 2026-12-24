import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 max-w-2xl"
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8E4] bg-[#E5F2EE] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#164E4A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D49A70]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="mt-3.5 text-2xl font-bold tracking-tight text-[#253532] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 text-base leading-relaxed text-[#687873]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
