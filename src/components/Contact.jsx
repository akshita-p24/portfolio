import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    const subjectEncoded = encodeURIComponent(form.subject.trim());
    const bodyEncoded = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    window.location.href = mailtoUrl;

    setStatus({
      type: 'info',
      text: `Draft prepared in your default email client for ${PERSONAL_INFO.email}. Because this static site does not use a backend mail server, please send the opened email draft or copy the address directly.`,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus({
        type: 'error',
        text: `Could not access clipboard. You can email ${PERSONAL_INFO.email} directly.`,
      });
    }
  };

  return (
    <section id="contact" className="bg-[#F7F7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Get in Touch"
          description="Open to Software Development Engineer (SDE), AI/ML Engineer, and Software Engineer internship opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Featured Dark Emerald Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="card-layered h-full rounded-[20px] border border-[#164E4A] bg-[#164E4A] p-6 text-white sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#E5F2EE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D49A70]" aria-hidden="true" />
                <span>Direct Channels</span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">
                Let&apos;s Connect
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E5F2EE]/85">
                Reach out directly via email, LinkedIn, or GitHub for internships, research, or software engineering roles.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5 transition-colors hover:bg-white/15">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D49A70] text-[#253532]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#E5F2EE]/75">
                        Email
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="block truncate text-sm font-semibold text-white hover:underline"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-[#164E4A] transition-colors hover:bg-[#E5F2EE]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5 transition-colors hover:bg-white/15"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#D49A70]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#E5F2EE]/75">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Connect on LinkedIn
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5 transition-colors hover:bg-white/15"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#D49A70]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#E5F2EE]/75">
                      GitHub
                    </p>
                    <p className="text-sm font-semibold text-white">
                      github.com/akshita-p24
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#D49A70]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#E5F2EE]/75">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="card-layered relative overflow-hidden rounded-[20px] border border-[#DCE8E4] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-[#0F766E]" />
            <h3 className="text-base font-bold text-[#253532]">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#687873]">
              Fill out the form below to compose an email draft in your mail client.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#164E4A]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 w-full rounded-xl border bg-[#F7F7F2] px-3.5 py-2.5 text-sm text-[#253532] placeholder:text-[#687873]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 ${
                      errors.name ? 'border-red-400' : 'border-[#DCE8E4] focus:border-[#0F766E]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#164E4A]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 w-full rounded-xl border bg-[#F7F7F2] px-3.5 py-2.5 text-sm text-[#253532] placeholder:text-[#687873]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 ${
                      errors.email ? 'border-red-400' : 'border-[#DCE8E4] focus:border-[#0F766E]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#164E4A]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / Project Collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-1.5 w-full rounded-xl border bg-[#F7F7F2] px-3.5 py-2.5 text-sm text-[#253532] placeholder:text-[#687873]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 ${
                    errors.subject ? 'border-red-400' : 'border-[#DCE8E4] focus:border-[#0F766E]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#164E4A]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about the role, team, or opportunity..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1.5 w-full rounded-xl border bg-[#F7F7F2] px-3.5 py-2.5 text-sm text-[#253532] placeholder:text-[#687873]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/25 ${
                    errors.message ? 'border-red-400' : 'border-[#DCE8E4] focus:border-[#0F766E]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    status.type === 'error'
                      ? 'border-red-200 bg-red-50 text-red-700'
                      : 'border-[#DCE8E4] bg-[#E5F2EE] text-[#164E4A]'
                  }`}
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#164E4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
