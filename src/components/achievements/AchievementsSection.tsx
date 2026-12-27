"use client";

import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { achievementHeadline, achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function AchievementsSection() {
  const featured = achievements.filter((a) => a.tier === "featured");
  const others = achievements.filter((a) => a.tier !== "featured");

  return (
    <section
      id="achievements"
      className="relative overflow-x-clip bg-[#111315] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E8E5DF]/[0.09]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="04"
          eyebrow="Achievements"
          title="Proven in competitive engineering arenas."
          align="between"
          description={achievementHeadline.subtext}
        />

        {/* Signature Hero Achievement Monument */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="corner-frame mb-10 border border-[#E8E5DF]/[0.12] bg-gradient-to-br from-[#25282A] via-[#1C1F21] to-[#111315] p-8 sm:p-12"
        >
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#B6A58A]">
                <Trophy className="h-4 w-4" />
                <span>Headline Recognition</span>
              </div>
              <div className="font-display text-4xl font-semibold tracking-[-0.04em] text-[#E8E5DF] sm:text-5xl lg:text-6xl">
                <AnimatedCounter
                  target={achievementHeadline.multiplier}
                  duration={900}
                  className="text-[#B6A58A]"
                />
                <span className="ml-2">{achievementHeadline.label}</span>
              </div>
            </div>

            <div className="border-t border-[#E8E5DF]/[0.08] pt-5 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                Verified Prize Highlight
              </div>
              <div className="mt-2 font-display text-3xl font-medium text-[#E8E5DF]">
                ₹<AnimatedCounter target={50000} duration={1300} />
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#9AA5AD]">
                Next G.D. Naidu Challenge 2026
              </div>
            </div>
          </div>
        </motion.div>

        {/* Featured State Achievements */}
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col justify-between border border-[#E8E5DF]/[0.1] bg-[#181B1D] p-8 transition-colors hover:border-[#B6A58A]/45"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B6A58A]">
                    {item.position}
                  </span>
                  {item.year && (
                    <span className="border border-[#E8E5DF]/12 px-2.5 py-0.5 font-mono text-[10px] text-[#87939B]">
                      {item.year}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-[#E8E5DF] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AA5AD]">
                  {item.organization}
                  {item.track ? ` · ${item.track}` : ""}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#87939B] sm:text-base">
                  {item.description}
                </p>
              </div>

              {item.prize && (
                <div className="mt-8 flex items-center justify-between border-t border-[#E8E5DF]/[0.08] pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#87939B]">
                    Award
                  </span>
                  <span className="font-mono text-sm font-medium text-[#B6A58A]">
                    {item.prize}
                  </span>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Additional Verified Recognition List */}
        <div className="mt-6 grid gap-px border border-[#E8E5DF]/[0.09] bg-[#E8E5DF]/[0.09] md:grid-cols-2">
          {others.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 bg-[#181B1D] p-6 sm:p-7"
            >
              <Award className="mt-1 h-5 w-5 shrink-0 text-[#9AA5AD]" />
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#B6A58A]">
                  {item.position}
                </div>
                <h3 className="mt-1 font-display text-xl font-medium text-[#E8E5DF]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#87939B]">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
