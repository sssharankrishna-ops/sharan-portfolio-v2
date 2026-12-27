"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { codingProfile } from "@/data/coding";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const projectTitleMap = new Map(projects.map((p) => [p.slug, p.title]));
const totalVerifiedSkills = skillCategories.reduce(
  (sum, cat) => sum + cat.items.length,
  0
);

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleCategories =
    activeId === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeId);

  return (
    <section
      id="skills"
      className="relative overflow-x-clip bg-[#111315] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E8E5DF]/[0.09]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="06"
          eyebrow="Technical Stack"
          title="Tools, languages, and core foundations."
          description="Verified technologies from coursework, hackathons, and projects. Technologies used inside featured case studies link directly to them."
          align="between"
        />

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-2 border-b border-[#E8E5DF]/[0.08] pb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeId === "all"}
            onClick={() => setActiveId("all")}
            className={cn(
              "border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors",
              activeId === "all"
                ? "border-[#B6A58A] bg-[#B6A58A]/12 text-[#B6A58A]"
                : "border-[#E8E5DF]/[0.1] bg-[#181B1D] text-[#87939B] hover:border-[#E8E5DF]/25 hover:text-[#E8E5DF]"
            )}
          >
            All Domains
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeId === cat.id}
              onClick={() => setActiveId(cat.id)}
              className={cn(
                "border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors",
                activeId === cat.id
                  ? "border-[#B6A58A] bg-[#B6A58A]/12 text-[#B6A58A]"
                  : "border-[#E8E5DF]/[0.1] bg-[#181B1D] text-[#87939B] hover:border-[#E8E5DF]/25 hover:text-[#E8E5DF]"
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "grid gap-6",
              activeId === "all" ? "md:grid-cols-2 lg:grid-cols-3" : "max-w-2xl"
            )}
          >
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between border border-[#E8E5DF]/[0.09] bg-[#181B1D] p-7 transition-colors hover:border-[#E8E5DF]/[0.18]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#87939B]">
                    <span className="text-[#B6A58A]">{category.index}</span>
                    <span>{category.items.length} Verified</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#E8E5DF]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#87939B]">
                    {category.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="group relative flex min-h-[42px] flex-col justify-center border border-[#E8E5DF]/[0.1] bg-[#111315] px-3.5 py-2 transition-colors hover:border-[#B6A58A]/50"
                      >
                        <span className="font-mono text-xs text-[#E8E5DF]">
                          {skill.name}
                        </span>
                        {skill.projectSlugs && skill.projectSlugs.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {skill.projectSlugs.map((slug) => (
                              <Link
                                key={slug}
                                href={`/projects/${slug}`}
                                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#B6A58A]/85 transition-colors hover:text-[#CAB99F]"
                              >
                                {projectTitleMap.get(slug) ?? slug}
                                <ArrowUpRight className="h-2.5 w-2.5" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* 6th Architectural Stack Summary Card — balances the 3×2 desktop grid */}
            {activeId === "all" && (
              <div className="corner-frame flex flex-col justify-between border border-[#B6A58A]/30 bg-[#1D2022] p-7">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#87939B]">
                    <span className="text-[#B6A58A]">06</span>
                    <span>Stack Overview</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#E8E5DF]">
                    Applied Across Real Builds
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9AA5AD]">
                    Every skill listed here backs verified coursework, competitive programming practice, or shipped engineering projects.
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-px border border-[#E8E5DF]/[0.09] bg-[#E8E5DF]/[0.09]">
                    <div className="bg-[#111315] p-4">
                      <div className="font-display text-2xl font-medium text-[#E8E5DF]">
                        {totalVerifiedSkills}
                      </div>
                      <div className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#87939B]">
                        Verified Skills
                      </div>
                    </div>
                    <div className="bg-[#111315] p-4">
                      <div className="font-display text-2xl font-medium text-[#B6A58A]">
                        {projects.length}
                      </div>
                      <div className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#87939B]">
                        Featured Builds
                      </div>
                    </div>
                    <div className="bg-[#111315] p-4">
                      <div className="font-display text-2xl font-medium text-[#E8E5DF]">
                        {codingProfile.problemsSolved}
                      </div>
                      <div className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#87939B]">
                        LeetCode Solved
                      </div>
                    </div>
                    <div className="bg-[#111315] p-4">
                      <div className="font-display text-2xl font-medium text-[#B6A58A]">
                        2×
                      </div>
                      <div className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#87939B]">
                        State Winner
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E8E5DF]/[0.09] pt-5">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 bg-[#E8E5DF] px-4 py-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#111315] transition-colors hover:bg-[#B6A58A]"
                  >
                    View Projects
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  {profile.resumeAvailable && (
                    <a
                      href={profile.resumePath}
                      download="Sharan_Krishna_Resume.pdf"
                      className="inline-flex items-center gap-1.5 border border-[#B6A58A]/40 px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E8E5DF] transition-colors hover:border-[#B6A58A] hover:text-[#B6A58A]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#B6A58A]" />
                      Resume
                    </a>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
