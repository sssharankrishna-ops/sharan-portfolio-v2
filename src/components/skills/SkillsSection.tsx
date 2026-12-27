"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const projectTitleMap = new Map(projects.map((p) => [p.slug, p.title]));

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleCategories =
    activeId === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeId);

  return (
    <section
      id="skills"
      className="relative overflow-x-clip bg-[#101114] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.09]"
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
          className="mb-10 flex flex-wrap gap-2 border-b border-white/[0.08] pb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeId === "all"}
            onClick={() => setActiveId("all")}
            className={cn(
              "border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors",
              activeId === "all"
                ? "border-[#62E6FF] bg-[#62E6FF]/12 text-[#62E6FF]"
                : "border-white/[0.1] bg-[#17191E] text-[#929BA8] hover:border-white/25 hover:text-[#F4F6F8]"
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
                  ? "border-[#62E6FF] bg-[#62E6FF]/12 text-[#62E6FF]"
                  : "border-white/[0.1] bg-[#17191E] text-[#929BA8] hover:border-white/25 hover:text-[#F4F6F8]"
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
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between border border-white/[0.09] bg-[#17191E] p-7 transition-colors hover:border-white/[0.18]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#929BA8]">
                    <span className="text-[#62E6FF]">{category.index}</span>
                    <span>{category.items.length} Verified</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F6F8]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#929BA8]">
                    {category.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="group relative border border-white/[0.1] bg-[#101114] px-3.5 py-2 transition-colors hover:border-[#62E6FF]/50"
                      >
                        <span className="font-mono text-xs text-[#F4F6F8]">
                          {skill.name}
                        </span>
                        {skill.projectSlugs && skill.projectSlugs.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {skill.projectSlugs.map((slug) => (
                              <Link
                                key={slug}
                                href={`/projects/${slug}`}
                                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#62E6FF]/85 transition-colors hover:text-[#82EEFF]"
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
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
