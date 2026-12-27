"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-x-clip bg-[#101114] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.09]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-eng-grid-fine opacity-40 [mask-image:linear-gradient(to_bottom,transparent,#000_25%,#000_75%,transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          eyebrow="Professional Experience"
          title="Applied engineering in a production environment."
          description="Verified internship experience focused on disciplined software development, debugging, and self-directed technical growth."
          align="between"
        />

        <div className="relative border-l border-white/[0.12] pl-6 sm:pl-10 lg:ml-16">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative pb-4"
            >
              {/* Timeline marker node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#62E6FF] bg-[#101114] sm:-left-[47px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#62E6FF]" />
              </span>

              <div className="border border-white/[0.09] bg-[#17191E] p-7 sm:p-10">
                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Meta column */}
                  <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                    <span className="inline-flex w-fit items-center gap-2 border border-[#62E6FF]/35 bg-[#62E6FF]/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#62E6FF]">
                      {exp.type}
                    </span>

                    <div className="space-y-2.5 pt-2 font-mono text-xs text-[#A5B6C8]">
                      <div className="flex items-center gap-2.5">
                        <Calendar className="h-3.5 w-3.5 text-[#62E6FF]" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MapPin className="h-3.5 w-3.5 text-[#929BA8]" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Building2 className="h-3.5 w-3.5 text-[#929BA8]" />
                        <span>{exp.role}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content column */}
                  <div className="lg:col-span-8">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F6F8] sm:text-3xl">
                      {exp.company}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#62E6FF]">
                      {exp.role}
                    </p>

                    <ul className="mt-7 space-y-4">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-4 text-base leading-relaxed text-[#A5B6C8]"
                        >
                          <span className="mt-2 font-mono text-[10px] text-[#62E6FF]">
                            0{bIdx + 1}
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
