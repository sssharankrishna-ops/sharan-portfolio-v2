"use client";

import { motion } from "framer-motion";
import { Cpu, Shield, Code2, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

const focusPillars = [
  {
    icon: Cpu,
    index: "01",
    title: "AI, ML & Computer Vision",
    detail:
      "Designing applied vision pipelines, vector search indexing, and machine learning evaluation workflows.",
  },
  {
    icon: Code2,
    index: "02",
    title: "Full-Stack Engineering",
    detail:
      "Building responsive React and TypeScript interfaces backed by FastAPI, WebSockets, and relational storage.",
  },
  {
    icon: Shield,
    index: "03",
    title: "Cybersecurity Foundations",
    detail:
      "Studying network security principles, threat awareness, and online fraud prevention methodologies.",
  },
  {
    icon: Terminal,
    index: "04",
    title: "Algorithms & Hackathons",
    detail:
      "Translating competitive programming discipline into rapid, working engineering prototypes under tight deadlines.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-[#181B1D] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E8E5DF]/[0.09]"
      />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Curiosity drives the build. Engineering makes it real."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-display text-xl font-normal leading-[1.45] tracking-[-0.015em] text-[#E8E5DF] sm:text-2xl">
              {profile.positioningStatement}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-[1.78] text-[#87939B]">
              Currently a second-year Computer Science and Engineering undergraduate at{" "}
              <span className="text-[#E8E5DF]">Chennai Institute of Technology</span>, I spend my
              time moving between foundational computer science, competitive programming, and
              building real systems across artificial intelligence, computer vision, full-stack
              development, and cybersecurity.
            </p>

            {/* Core motto strip */}
            <blockquote className="mt-10 border-l-2 border-[#B6A58A] pl-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B6A58A]">
                Core Positioning
              </p>
              <p className="mt-2 font-display text-lg font-medium text-[#E8E5DF] sm:text-xl">
                &ldquo;{profile.coreMotto}&rdquo;
              </p>
            </blockquote>
          </motion.div>

          {/* Academic & technical specification panel */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="corner-frame border border-[#E8E5DF]/[0.09] bg-[#111315] p-7 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-[#E8E5DF]/[0.08] pb-4 font-mono text-[10.5px] uppercase tracking-[0.2em]">
                <span className="text-[#B6A58A]">Academic Spec</span>
                <span className="text-[#87939B]">{profile.academicSnapshot.period}</span>
              </div>

              <dl className="space-y-5">
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                    Degree
                  </dt>
                  <dd className="font-display text-lg font-medium text-[#E8E5DF]">
                    {profile.academicSnapshot.degree}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 border-t border-[#E8E5DF]/[0.07] pt-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                    Institution
                  </dt>
                  <dd className="text-base text-[#E8E5DF]">
                    {profile.academicSnapshot.institution}
                  </dd>
                  <dd className="font-mono text-[11px] text-[#87939B]">
                    Affiliated to {profile.academicSnapshot.university}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-6 border-t border-[#E8E5DF]/[0.07] pt-4">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                      Standing
                    </dt>
                    <dd className="mt-1 font-display text-lg font-medium text-[#E8E5DF]">
                      {profile.academicSnapshot.year}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                      CGPA
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-semibold text-[#B6A58A]">
                      {profile.academicSnapshot.cgpa}
                    </dd>
                  </div>
                </div>
                <div className="border-t border-[#E8E5DF]/[0.07] pt-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                    Base
                  </dt>
                  <dd className="mt-1 text-sm text-[#9AA5AD]">{profile.location}</dd>
                </div>
              </dl>
            </div>
          </motion.aside>
        </div>

        {/* 4-column engineering domains grid */}
        <div className="mt-16 grid gap-px border border-[#E8E5DF]/[0.09] bg-[#E8E5DF]/[0.09] sm:grid-cols-2 lg:grid-cols-4">
          {focusPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-[#181B1D] p-7 transition-colors hover:bg-[#202325]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <Icon className="h-5 w-5 text-[#B6A58A] transition-transform duration-300 group-hover:scale-110" />
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#87939B]">
                    {pillar.index}
                  </span>
                </div>
                <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#E8E5DF]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#87939B]">
                  {pillar.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
