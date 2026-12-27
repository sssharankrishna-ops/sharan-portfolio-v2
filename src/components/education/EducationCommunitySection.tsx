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
      className="relative overflow-x-clip bg-[#101114] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.09]"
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
            className="corner-frame flex flex-col justify-between border border-white/[0.1] bg-[#17191E] p-8 sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em]">
                <span className="inline-flex items-center gap-2 text-[#62E6FF]">
                  <GraduationCap className="h-4 w-4" />
                  Academic Timeline
                </span>
                <span className="text-[#929BA8]">{edu.period}</span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F6F8] sm:text-3xl">
                {edu.institution}
              </h3>
              <p className="mt-2 text-lg text-[#A5B6C8]">{edu.degree}</p>
              <p className="mt-1 font-mono text-xs text-[#929BA8]">
                {edu.university} · {edu.location}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-white/[0.08] py-5 sm:grid-cols-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929BA8]">
                    CGPA
                  </div>
                  <div className="mt-1 font-display text-3xl font-semibold text-[#62E6FF]">
                    {edu.cgpa}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929BA8]">
                    Current Year
                  </div>
                  <div className="mt-1 font-display text-xl font-medium text-[#F4F6F8]">
                    {edu.currentYear}
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929BA8]">
                    Duration
                  </div>
                  <div className="mt-1 font-mono text-sm text-[#F4F6F8]">
                    {edu.period}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {edu.focusAreas.map((area) => (
                <span
                  key={area}
                  className="border border-white/[0.09] bg-[#101114] px-3 py-1 font-mono text-[10.5px] text-[#A5B6C8]"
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
              className="border border-white/[0.09] bg-[#17191E] p-7 sm:p-8"
            >
              <div className="mb-5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#62E6FF]">
                <Users className="h-4 w-4" />
                <span>Community & Memberships</span>
              </div>

              <ul className="divide-y divide-white/[0.07]">
                {communityMemberships.map((m) => (
                  <li key={m.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-medium text-[#F4F6F8]">
                        {m.organization}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5B6C8]">
                        {m.role}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#929BA8]">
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
              className="border border-white/[0.09] bg-[#17191E] p-7 sm:p-8"
            >
              <div className="mb-5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#62E6FF]">
                <Globe className="h-4 w-4" />
                <span>Languages</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="border border-white/[0.08] bg-[#101114] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-base font-medium text-[#F4F6F8]">
                        {lang.language}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#929BA8]">
                      {lang.level}
                    </div>
                    {/* 4-segment discrete proficiency indicator */}
                    <div className="mt-3 flex gap-1" aria-hidden="true">
                      {[1, 2, 3, 4].map((seg) => (
                        <span
                          key={seg}
                          className={`h-1 flex-1 ${
                            seg <= lang.levelScore ? "bg-[#62E6FF]" : "bg-white/10"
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
