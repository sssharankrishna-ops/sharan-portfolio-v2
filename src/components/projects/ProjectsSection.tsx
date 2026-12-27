"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectVisual } from "@/components/projects/ProjectVisual";

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="relative overflow-x-clip bg-[#17191E] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.09]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Systems engineered from problem statement to working code."
          description="Selected work spanning real-time computer vision, forensic search pipelines, interactive memory research, and clinical risk modeling."
          align="between"
        />

        <div className="space-y-10 lg:space-y-14">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="group border border-white/[0.09] bg-[#101114] transition-colors hover:border-white/[0.2]"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Visual schematic panel */}
                  <div
                    className={`relative p-5 sm:p-7 lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="block w-full text-left focus-visible:outline-none"
                      aria-label={`Inspect ${project.title} details`}
                    >
                      <ProjectVisual
                        theme={project.visualTheme}
                        className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-[1.012]"
                      />
                    </button>

                    {/* Compact highlight rail */}
                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.08] pt-4">
                      {project.highlights.map((h) => (
                        <div key={h.label}>
                          <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#929BA8]">
                            {h.label}
                          </div>
                          <div className="mt-1 font-mono text-xs font-medium text-[#F4F6F8]">
                            {h.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Editorial detail panel */}
                  <div
                    className={`flex flex-col justify-between border-t border-white/[0.08] p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:p-10 ${
                      isEven
                        ? "lg:order-1 lg:border-r lg:border-white/[0.08]"
                        : "lg:order-2 lg:border-l lg:border-white/[0.08]"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#62E6FF]">
                          {project.index} / {project.category}
                        </span>
                        <span className="border border-white/15 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5B6C8]">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-3xl font-medium tracking-[-0.03em] text-[#F4F6F8] sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#A5B6C8]">
                        {project.subtitle}
                      </p>

                      <p className="mt-5 text-base leading-[1.7] text-[#929BA8]">
                        {project.summary}
                      </p>

                      {/* Verified tech tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/[0.1] bg-[#17191E] px-3 py-1 font-mono text-[11px] text-[#A5B6C8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action footer */}
                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 bg-[#62E6FF] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B0D10] transition-colors hover:bg-[#82EEFF]"
                      >
                        Case Study
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F6F8] transition-colors hover:border-[#62E6FF]/50 hover:text-[#62E6FF]"
                      >
                        Quick View
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.repositoryUrl && (
                        <a
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5B6C8] transition-colors hover:text-[#62E6FF]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5B6C8] transition-colors hover:text-[#62E6FF]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Quick-view Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#14161B] p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center border border-white/15 text-[#F4F6F8] transition-colors hover:border-[#62E6FF] hover:text-[#62E6FF]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-12">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#62E6FF]">
                  {selected.index} / {selected.category} · {selected.status}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-[#F4F6F8]"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#A5B6C8]">{selected.subtitle}</p>
              </div>

              <div className="mt-6">
                <ProjectVisual theme={selected.visualTheme} className="aspect-[16/9] w-full" />
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#62E6FF]">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5B6C8]">
                    {selected.problemStatement}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#62E6FF]">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5B6C8]">
                    {selected.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#F4F6F8]">
                  Verified Implemented Scope
                </h4>
                <ul className="mt-3 space-y-2">
                  {selected.implementedScope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#929BA8]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#62E6FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.conceptualScope && selected.conceptualScope.length > 0 && (
                <div className="mt-5 border border-white/[0.08] bg-[#101114] p-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5B6C8]">
                    Conceptual / Design Scope Note
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#929BA8]">
                    {selected.conceptualScope.map((note) => (
                      <li key={note}>• {note}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <span className="font-mono text-[10.5px] text-[#929BA8]">
                  {selected.repositoryUrl
                    ? "Verified repository linked"
                    : "Repository link editable in src/data/projects.ts"}
                </span>
                <Link
                  href={`/projects/${selected.slug}`}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 bg-[#62E6FF] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B0D10] transition-colors hover:bg-[#82EEFF]"
                >
                  Open Full Page
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
