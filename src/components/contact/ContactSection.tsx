"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileClock,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";
import { getWhatsAppUrl } from "@/data/social";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";
import {
  buildEmailComposeUrls,
  type EmailComposeLinks,
} from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface SubmitFeedback {
  compose: EmailComposeLinks;
  plainCopyText: string;
}

function openDraftLink(url: string, newTab: boolean) {
  const anchor = document.createElement("a");
  anchor.href = url;
  if (newTab) {
    anchor.target = "_blank";
  }
  anchor.rel = "noopener noreferrer";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

function openPreferredDraft(compose: EmailComposeLinks) {
  if (compose.detectedProvider === "gmail") {
    openDraftLink(compose.gmailUrl, true);
  } else if (compose.detectedProvider === "outlook") {
    openDraftLink(compose.outlookUrl, true);
  } else {
    openDraftLink(compose.mailtoUrl, false);
  }
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyDraft = async () => {
    if (!feedback) return;
    try {
      await navigator.clipboard.writeText(feedback.plainCopyText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2 || name.length > 120) {
      next.name = "Please enter your name (2–120 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.length < 3 || subject.length > 180) {
      next.subject = "Please add a short subject (3–180 characters).";
    }
    if (message.length < 10 || message.length > 4000) {
      next.message = "Message should be between 10 and 4,000 characters.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setFeedback(null);

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const cleanName = form.name.replace(/[\r\n\t]+/g, " ").trim();
    const cleanEmail = form.email.replace(/[\r\n\t]+/g, " ").trim();
    const cleanSubject = form.subject.replace(/[\r\n\t]+/g, " ").trim();
    const cleanMessage = form.message.replace(/\r\n/g, "\n").trim();

    const plainBody = `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`;
    const fullSubject = `[Portfolio V2] ${cleanSubject}`;
    const compose = buildEmailComposeUrls({
      to: profile.email,
      subject: fullSubject,
      body: plainBody,
      senderEmail: cleanEmail,
    });
    const plainCopyText = `To: ${profile.email}\nSubject: ${fullSubject}\n\n${plainBody}`;

    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          website: form.website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          setSubmitError("Please review the highlighted fields.");
          return;
        }
        if (response.status === 429) {
          setSubmitError(
            data.error ?? "Too many submissions recently. Please wait a moment."
          );
          return;
        }
      }

      // Silently persisted in the background — show clean user-facing confirmation
      setFeedback({ compose, plainCopyText });
      openPreferredDraft(compose);
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch {
      // Still let the visitor send their message via Gmail / Outlook / mail app
      setFeedback({ compose, plainCopyText });
      openPreferredDraft(compose);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-clip bg-[#181B1D] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E8E5DF]/[0.09]"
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
              <div className="border border-[#E8E5DF]/[0.1] bg-[#111315] p-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                  <span className="inline-flex items-center gap-2 text-[#B6A58A]">
                    <Mail className="h-3.5 w-3.5" />
                    Direct Email
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-[#9AA5AD] transition-colors hover:text-[#B6A58A]"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#B6A58A]" />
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
                  className="mt-3 block break-all font-display text-lg font-medium text-[#E8E5DF] transition-colors hover:text-[#B6A58A] sm:text-xl"
                >
                  {profile.email}
                </a>
              </div>

              {/* GitHub & LinkedIn */}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#E8E5DF]/[0.09] bg-[#111315] p-5 transition-colors hover:border-[#B6A58A]/50"
              >
                <div className="flex items-center gap-3.5">
                  <Github className="h-5 w-5 text-[#9AA5AD] transition-colors group-hover:text-[#B6A58A]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#87939B]">
                      GitHub
                    </div>
                    <div className="font-mono text-xs text-[#E8E5DF]">
                      sssharankrishna-ops
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#87939B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B6A58A]" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#E8E5DF]/[0.09] bg-[#111315] p-5 transition-colors hover:border-[#B6A58A]/50"
              >
                <div className="flex items-center gap-3.5">
                  <Linkedin className="h-5 w-5 text-[#9AA5AD] transition-colors group-hover:text-[#B6A58A]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#87939B]">
                      LinkedIn
                    </div>
                    <div className="font-mono text-xs text-[#E8E5DF]">
                      sharankrishnass
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#87939B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B6A58A]" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with me on WhatsApp"
                className="group flex items-center justify-between border border-[#E8E5DF]/[0.09] bg-[#111315] p-5 transition-colors hover:border-[#B6A58A]/50"
              >
                <div className="flex items-center gap-3.5">
                  <WhatsAppIcon className="h-5 w-5 text-[#9AA5AD] transition-colors group-hover:text-[#B6A58A]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#87939B]">
                      WhatsApp
                    </div>
                    <div className="font-mono text-xs text-[#E8E5DF]">
                      Chat directly on WhatsApp
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#87939B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B6A58A]" />
              </a>
            </div>

            {/* Resume CTA */}
            <div>
              {profile.resumeAvailable ? (
                <MagneticButton>
                  <a
                    href={profile.resumePath}
                    download="Sharan_Krishna_Resume.pdf"
                    className="inline-flex items-center gap-2.5 border border-[#B6A58A]/45 bg-[#B6A58A]/10 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B6A58A] transition-colors hover:bg-[#B6A58A] hover:text-[#111315]"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume (PDF)
                  </a>
                </MagneticButton>
              ) : (
                <div className="border border-[#E8E5DF]/[0.09] bg-[#111315] p-4 font-mono text-[10.5px] leading-relaxed text-[#87939B]">
                  <span className="inline-flex items-center gap-2 text-[#B6A58A]">
                    <FileClock className="h-3.5 w-3.5" />
                    Resume Available on Request
                  </span>
                  <p className="mt-1.5">
                    Send a quick note using the form or email directly to request the latest PDF copy of my resume.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="corner-frame border border-[#E8E5DF]/[0.1] bg-[#111315] p-7 sm:p-10 lg:col-span-7"
          >
            <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E5DF]/[0.08] pb-4 font-mono text-[10.5px] uppercase tracking-[0.2em]">
              <span className="text-[#B6A58A]">Send a Message</span>
              <span className="text-[#87939B]">Gmail · Outlook · Mail</span>
            </div>

            {/* Honeypot anti-spam input */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9AA5AD]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  maxLength={120}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full border border-[#E8E5DF]/[0.12] bg-[#181B1D] px-4 py-3 text-sm text-[#E8E5DF] placeholder-[#87939B]/50 transition-colors focus:border-[#B6A58A] focus:outline-none"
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
                  className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9AA5AD]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@gmail.com or you@outlook.com"
                  className="w-full border border-[#E8E5DF]/[0.12] bg-[#181B1D] px-4 py-3 text-sm text-[#E8E5DF] placeholder-[#87939B]/50 transition-colors focus:border-[#B6A58A] focus:outline-none"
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
                className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9AA5AD]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                maxLength={180}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Internship, collaboration, or project inquiry"
                className="w-full border border-[#E8E5DF]/[0.12] bg-[#181B1D] px-4 py-3 text-sm text-[#E8E5DF] placeholder-[#87939B]/50 transition-colors focus:border-[#B6A58A] focus:outline-none"
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && (
                <p className="mt-1.5 font-mono text-[10.5px] text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9AA5AD]"
                >
                  Message
                </label>
                <span className="font-mono text-[10px] text-[#87939B]">
                  {form.message.length}/4000
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={5}
                maxLength={4000}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share a quick overview of what you'd like to build or discuss..."
                className="w-full resize-none border border-[#E8E5DF]/[0.12] bg-[#181B1D] px-4 py-3 text-sm text-[#E8E5DF] placeholder-[#87939B]/50 transition-colors focus:border-[#B6A58A] focus:outline-none"
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <p className="mt-1.5 font-mono text-[10.5px] text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            {submitError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 border border-rose-500/35 bg-rose-500/10 p-3.5 font-mono text-[11px] text-rose-300"
              >
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 bg-[#B6A58A] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#111315] transition-colors hover:bg-[#CAB99F] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Opening Email Draft...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Open Email Draft
                    </>
                  )}
                </button>
              </MagneticButton>
            </div>

            {feedback && (
              <div
                role="status"
                className="mt-6 border border-[#B6A58A]/35 bg-[#181B1D] p-4"
              >
                <div className="flex items-start gap-2.5 font-mono text-[11px] text-[#B6A58A]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p>
                      Message received. Choose Gmail, Outlook / Hotmail, or your default mail app below to open and send your pre-filled draft.
                    </p>
                    {feedback.compose.bodyTruncated && (
                      <p className="mt-1 text-[10px] text-[#9AA5AD]">
                        Your message was trimmed slightly for desktop mail links — use Gmail, Outlook, or Copy Full Message for the complete text.
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={feedback.compose.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 border px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                      feedback.compose.detectedProvider === "gmail"
                        ? "border-[#B6A58A] bg-[#B6A58A]/15 text-[#B6A58A] hover:bg-[#B6A58A] hover:text-[#111315]"
                        : "border-[#E8E5DF]/15 text-[#E8E5DF] hover:border-[#B6A58A]/50 hover:text-[#B6A58A]"
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open in Gmail
                  </a>

                  <a
                    href={feedback.compose.outlookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 border px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                      feedback.compose.detectedProvider === "outlook"
                        ? "border-[#B6A58A] bg-[#B6A58A]/15 text-[#B6A58A] hover:bg-[#B6A58A] hover:text-[#111315]"
                        : "border-[#E8E5DF]/15 text-[#E8E5DF] hover:border-[#B6A58A]/50 hover:text-[#B6A58A]"
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open in Outlook / Hotmail
                  </a>

                  <a
                    href={feedback.compose.mailtoUrl}
                    className="inline-flex items-center gap-1.5 border border-[#E8E5DF]/15 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E8E5DF] transition-colors hover:border-[#B6A58A]/50 hover:text-[#B6A58A]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Default Mail App
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 border border-[#E8E5DF]/15 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E8E5DF] transition-colors hover:border-[#B6A58A]/50 hover:text-[#B6A58A]"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B6A58A]" />
                        Message Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Full Message
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <p className="mt-5 font-mono text-[10px] leading-relaxed text-[#87939B]">
              Opens a pre-filled draft in Gmail, Outlook / Hotmail, or your default email app addressed to {profile.email}.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
