"use client";

import { motion } from "framer-motion";
import { GraduationCap, Globe, Users } from "lucide-react";
import { communityMemberships, education, languages } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationCommunitySection() {
  const edu = education[0];

  return (
    <section
      id="education"
      className="relative overflow-x-clip bg-[#111315] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E8E5DF]/[0.09]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="08"
          eyebrow="Education & Community"
          title="Academic foundation and builder communities."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education Timeline Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="corner-frame flex flex-col justify-between border border-[#E8E5DF]/[0.1] bg-[#181B1D] p-8 sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em]">
                <span className="inline-flex items-center gap-2 text-[#B6A58A]">
                  <GraduationCap className="h-4 w-4" />
                  Academic Timeline
                </span>
                <span className="text-[#87939B]">{edu.period}</span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-[#E8E5DF] sm:text-3xl">
                {edu.institution}
              </h3>
              <p className="mt-2 text-lg text-[#9AA5AD]">{edu.degree}</p>
              <p className="mt-1 font-mono text-xs text-[#87939B]">
                {edu.university} · {edu.location}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-[#E8E5DF]/[0.08] py-5 sm:grid-cols-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#87939B]">
                    CGPA
                  </div>
                  <div className="mt-1 font-display text-3xl font-semibold text-[#B6A58A]">
                    {edu.cgpa}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#87939B]">
                    Current Year
                  </div>
                  <div className="mt-1 font-display text-xl font-medium text-[#E8E5DF]">
                    {edu.currentYear}
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#87939B]">
                    Duration
                  </div>
                  <div className="mt-1 font-mono text-sm text-[#E8E5DF]">
                    {edu.period}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {edu.focusAreas.map((area) => (
                <span
                  key={area}
                  className="border border-[#E8E5DF]/[0.09] bg-[#111315] px-3 py-1 font-mono text-[10.5px] text-[#9AA5AD]"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right column: Community & Languages */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Community Memberships */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="border border-[#E8E5DF]/[0.09] bg-[#181B1D] p-7 sm:p-8"
            >
              <div className="mb-5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B6A58A]">
                <Users className="h-4 w-4" />
                <span>Community & Memberships</span>
              </div>

              <ul className="divide-y divide-[#E8E5DF]/[0.07]">
                {communityMemberships.map((m) => (
                  <li key={m.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-medium text-[#E8E5DF]">
                        {m.organization}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AA5AD]">
                        {m.role}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#87939B]">
                      {m.description}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Languages compact strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="border border-[#E8E5DF]/[0.09] bg-[#181B1D] p-7 sm:p-8"
            >
              <div className="mb-5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B6A58A]">
                <Globe className="h-4 w-4" />
                <span>Languages</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="border border-[#E8E5DF]/[0.08] bg-[#111315] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-base font-medium text-[#E8E5DF]">
                        {lang.language}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#87939B]">
                      {lang.level}
                    </div>
                    {/* 4-segment discrete proficiency indicator */}
                    <div className="mt-3 flex gap-1" aria-hidden="true">
                      {[1, 2, 3, 4].map((seg) => (
                        <span
                          key={seg}
                          className={`h-1 flex-1 ${
                            seg <= lang.levelScore ? "bg-[#B6A58A]" : "bg-[#E8E5DF]/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
