"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { certifications } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative overflow-x-clip bg-[#181B1D] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E8E5DF]/[0.09]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="07"
          eyebrow="Certifications"
          title="Continuous learning, formally credentialed."
          description="Verified 2025 credentials covering Python, cybersecurity, Java, web foundations, and applied GenAI analytics."
          align="between"
        />

        <div className="grid gap-px border border-[#E8E5DF]/[0.09] bg-[#E8E5DF]/[0.09] sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group flex min-h-[210px] flex-col justify-between bg-[#111315] p-7 transition-colors hover:bg-[#1D2022]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B6A58A]">
                    {cert.category}
                  </span>
                  <span className="font-mono text-[10.5px] text-[#87939B]">
                    {cert.year}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-medium leading-snug tracking-[-0.015em] text-[#E8E5DF] transition-colors group-hover:text-[#B6A58A]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#E8E5DF]/[0.08] pt-4">
                <span className="font-mono text-[11px] text-[#9AA5AD]">
                  {cert.issuer}
                </span>
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#B6A58A]/75" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
