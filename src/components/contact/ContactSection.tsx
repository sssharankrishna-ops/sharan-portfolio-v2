"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileClock,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { formatMailtoUrl } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please add a short subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Message should be at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const mailto = formatMailtoUrl({
      to: profile.email,
      subject: `[Portfolio V2] ${form.subject.trim()}`,
      body: `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    });

    setStatus("sent");
    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-clip bg-[#17191E] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.09]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#62E6FF]/[0.05] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="09"
          eyebrow="Contact"
          title="Have something worth building? Let's create it."
          description="Open to engineering internships, hackathon collaborations, research discussions, and software projects."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct channels column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Primary Email Box */}
              <div className="border border-white/[0.1] bg-[#101114] p-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#929BA8]">
                  <span className="inline-flex items-center gap-2 text-[#62E6FF]">
                    <Mail className="h-3.5 w-3.5" />
                    Direct Email
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-[#A5B6C8] transition-colors hover:text-[#62E6FF]"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#62E6FF]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-3 block break-all font-display text-lg font-medium text-[#F4F6F8] transition-colors hover:text-[#62E6FF] sm:text-xl"
                >
                  {profile.email}
                </a>
              </div>

              {/* GitHub & LinkedIn */}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/[0.09] bg-[#101114] p-5 transition-colors hover:border-[#62E6FF]/50"
              >
                <div className="flex items-center gap-3.5">
                  <Github className="h-5 w-5 text-[#A5B6C8] transition-colors group-hover:text-[#62E6FF]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929BA8]">
                      GitHub
                    </div>
                    <div className="font-mono text-xs text-[#F4F6F8]">
                      sssharankrishna-ops
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#929BA8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#62E6FF]" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/[0.09] bg-[#101114] p-5 transition-colors hover:border-[#62E6FF]/50"
              >
                <div className="flex items-center gap-3.5">
                  <Linkedin className="h-5 w-5 text-[#A5B6C8] transition-colors group-hover:text-[#62E6FF]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929BA8]">
                      LinkedIn
                    </div>
                    <div className="font-mono text-xs text-[#F4F6F8]">
                      sharankrishnass
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#929BA8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#62E6FF]" />
              </a>
            </div>

            {/* Resume CTA */}
            <div>
              {profile.resumeAvailable ? (
                <MagneticButton>
                  <a
                    href={profile.resumePath}
                    download="Sharan_Krishna_Resume.pdf"
                    className="inline-flex items-center gap-2.5 border border-[#62E6FF]/45 bg-[#62E6FF]/10 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#62E6FF] transition-colors hover:bg-[#62E6FF] hover:text-[#0B0D10]"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume (PDF)
                  </a>
                </MagneticButton>
              ) : (
                <div className="border border-white/[0.09] bg-[#101114] p-4 font-mono text-[10.5px] leading-relaxed text-[#929BA8]">
                  <span className="inline-flex items-center gap-2 text-[#62E6FF]">
                    <FileClock className="h-3.5 w-3.5" />
                    Resume PDF Pending
                  </span>
                  <p className="mt-1.5">
                    Add <code className="text-[#F4F6F8]">Sharan_Krishna_Resume.pdf</code> to{" "}
                    <code className="text-[#F4F6F8]">public/resume/</code> and set{" "}
                    <code className="text-[#F4F6F8]">resumeAvailable: true</code> in{" "}
                    <code className="text-[#F4F6F8]">src/data/profile.ts</code>.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Contact Form (mailto fallback — zero API keys exposed) */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="corner-frame border border-white/[0.1] bg-[#101114] p-7 sm:p-10 lg:col-span-7"
          >
            <div className="mb-7 flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono text-[10.5px] uppercase tracking-[0.2em]">
              <span className="text-[#62E6FF]">Send a Message</span>
              <span className="text-[#929BA8]">Mailto Dispatch</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A5B6C8]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full border border-white/[0.12] bg-[#17191E] px-4 py-3 text-sm text-[#F4F6F8] placeholder-[#929BA8]/50 transition-colors focus:border-[#62E6FF] focus:outline-none"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <p className="mt-1.5 font-mono text-[10.5px] text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A5B6C8]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full border border-white/[0.12] bg-[#17191E] px-4 py-3 text-sm text-[#F4F6F8] placeholder-[#929BA8]/50 transition-colors focus:border-[#62E6FF] focus:outline-none"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <p className="mt-1.5 font-mono text-[10.5px] text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A5B6C8]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Internship, collaboration, or project inquiry"
                className="w-full border border-white/[0.12] bg-[#17191E] px-4 py-3 text-sm text-[#F4F6F8] placeholder-[#929BA8]/50 transition-colors focus:border-[#62E6FF] focus:outline-none"
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && (
                <p className="mt-1.5 font-mono text-[10.5px] text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A5B6C8]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share a quick overview of what you'd like to build or discuss..."
                className="w-full resize-none border border-white/[0.12] bg-[#17191E] px-4 py-3 text-sm text-[#F4F6F8] placeholder-[#929BA8]/50 transition-colors focus:border-[#62E6FF] focus:outline-none"
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <p className="mt-1.5 font-mono text-[10.5px] text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <MagneticButton>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[#62E6FF] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#0B0D10] transition-colors hover:bg-[#82EEFF]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Open Email Draft
                </button>
              </MagneticButton>

              {status === "sent" && (
                <p
                  role="status"
                  className="inline-flex items-center gap-2 font-mono text-[11px] text-[#62E6FF]"
                >
                  <Check className="h-3.5 w-3.5" />
                  Email client opened with your message.
                </p>
              )}
            </div>

            <p className="mt-5 font-mono text-[10px] leading-relaxed text-[#929BA8]">
              No backend or third-party tracking required — submitting validates your note and opens a pre-filled draft addressed to {profile.email}.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
