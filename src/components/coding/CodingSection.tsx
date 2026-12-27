"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, TrendingUp } from "lucide-react";
import { codingProfile } from "@/data/coding";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function CodingSection() {
  return (
    <section
      id="coding"
      className="relative overflow-x-clip bg-[#17191E] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.09]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-eng-grid opacity-35 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_25%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="05"
          eyebrow="Competitive Programming"
          title="Algorithmic discipline, measured consistently."
          description="User-confirmed LeetCode statistics reflecting ongoing problem-solving practice and rated contest performance."
          align="between"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary Stat: Problems Solved */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="corner-frame flex flex-col justify-between border border-white/[0.1] bg-[#101114] p-8 sm:p-10 lg:col-span-4"
          >
            <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#929BA8]">
              <span>{codingProfile.platform}</span>
              <Code2 className="h-4 w-4 text-[#62E6FF]" />
            </div>

            <div className="my-10">
              <div className="font-display text-6xl font-semibold tracking-[-0.05em] text-[#F4F6F8] sm:text-7xl">
                <AnimatedCounter target={codingProfile.problemsSolved} duration={1200} />
              </div>
              <div className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[#62E6FF]">
                Problems Solved
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#929BA8]">
              {codingProfile.lastUpdatedNote}
            </div>
          </motion.div>

          {/* Primary Stat: Contest Rating */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="corner-frame flex flex-col justify-between border border-[#62E6FF]/30 bg-[#101114] p-8 sm:p-10 lg:col-span-4"
          >
            <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#929BA8]">
              <span>Rated Contests</span>
              <TrendingUp className="h-4 w-4 text-[#62E6FF]" />
            </div>

            <div className="my-10">
              <div className="font-display text-6xl font-semibold tracking-[-0.05em] text-[#62E6FF] sm:text-7xl">
                <AnimatedCounter target={codingProfile.contestRating} duration={1350} />
              </div>
              <div className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F6F8]">
                Contest Rating
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#929BA8]">
              Editable in src/data/coding.ts
            </div>
          </motion.div>

          {/* Platform Identity & Focus Panel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between border border-white/[0.09] bg-[#14161B] p-8 sm:p-10 lg:col-span-4"
          >
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#62E6FF]">
                Problem-Solving Focus
              </div>
              <ul className="mt-6 space-y-5">
                {codingProfile.focusAreas.map((area) => (
                  <li key={area.name}>
                    <h3 className="font-display text-base font-medium text-[#F4F6F8]">
                      {area.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#929BA8]">
                      {area.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-5">
              {codingProfile.profileUrl ? (
                <a
                  href={codingProfile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#62E6FF] transition-colors hover:text-[#82EEFF]"
                >
                  Open LeetCode Profile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <p className="font-mono text-[10.5px] leading-relaxed text-[#929BA8]">
                  Profile link pending verification — configurable in{" "}
                  <code className="text-[#A5B6C8]">src/data/coding.ts</code>.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
