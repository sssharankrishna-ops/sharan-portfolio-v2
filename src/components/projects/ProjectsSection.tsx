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
      className="relative overflow-x-clip bg-[#181B1D] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E8E5DF]/[0.09]"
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
                className="group border border-[#E8E5DF]/[0.09] bg-[#111315] transition-colors hover:border-[#E8E5DF]/[0.2]"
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
                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#E8E5DF]/[0.08] pt-4">
                      {project.highlights.map((h) => (
                        <div key={h.label}>
                          <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#87939B]">
                            {h.label}
                          </div>
                          <div className="mt-1 font-mono text-xs font-medium text-[#E8E5DF]">
                            {h.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Editorial detail panel */}
                  <div
                    className={`flex flex-col justify-between border-t border-[#E8E5DF]/[0.08] p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:p-10 ${
                      isEven
                        ? "lg:order-1 lg:border-r lg:border-[#E8E5DF]/[0.08]"
                        : "lg:order-2 lg:border-l lg:border-[#E8E5DF]/[0.08]"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B6A58A]">
                          {project.index} / {project.category}
                        </span>
                        <span className="border border-[#E8E5DF]/15 bg-[#E8E5DF]/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AA5AD]">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-3xl font-medium tracking-[-0.03em] text-[#E8E5DF] sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#9AA5AD]">
                        {project.subtitle}
                      </p>

                      <p className="mt-5 text-base leading-[1.7] text-[#87939B]">
                        {project.summary}
                      </p>

                      {/* Verified tech tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#E8E5DF]/[0.1] bg-[#181B1D] px-3 py-1 font-mono text-[11px] text-[#9AA5AD]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action footer */}
                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E8E5DF]/[0.08] pt-6">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 bg-[#B6A58A] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#111315] transition-colors hover:bg-[#CAB99F]"
                      >
                        Case Study
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-2 border border-[#E8E5DF]/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8E5DF] transition-colors hover:border-[#B6A58A]/50 hover:text-[#B6A58A]"
                      >
                        Quick View
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.repositoryUrl && (
                        <a
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AA5AD] transition-colors hover:text-[#B6A58A]"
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AA5AD] transition-colors hover:text-[#B6A58A]"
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
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-[#E8E5DF]/15 bg-[#181B1D] p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center border border-[#E8E5DF]/15 text-[#E8E5DF] transition-colors hover:border-[#B6A58A] hover:text-[#B6A58A]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-12">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B6A58A]">
                  {selected.index} / {selected.category} · {selected.status}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-[#E8E5DF]"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#9AA5AD]">{selected.subtitle}</p>
              </div>

              <div className="mt-6">
                <ProjectVisual theme={selected.visualTheme} className="aspect-[16/9] w-full" />
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B6A58A]">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#9AA5AD]">
                    {selected.problemStatement}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B6A58A]">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#9AA5AD]">
                    {selected.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E8E5DF]/[0.08] pt-5">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E8E5DF]">
                  Verified Implemented Scope
                </h4>
                <ul className="mt-3 space-y-2">
                  {selected.implementedScope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#87939B]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6A58A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.conceptualScope && selected.conceptualScope.length > 0 && (
                <div className="mt-5 border border-[#E8E5DF]/[0.08] bg-[#111315] p-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9AA5AD]">
                    Conceptual / Design Scope Note
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#87939B]">
                    {selected.conceptualScope.map((note) => (
                      <li key={note}>• {note}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E5DF]/[0.08] pt-5">
                <span className="font-mono text-[10.5px] text-[#87939B]">
                  {selected.repositoryUrl
                    ? "Verified repository linked"
                    : "Repository link available upon request"}
                </span>
                <Link
                  href={`/projects/${selected.slug}`}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 bg-[#B6A58A] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#111315] transition-colors hover:bg-[#CAB99F]"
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
