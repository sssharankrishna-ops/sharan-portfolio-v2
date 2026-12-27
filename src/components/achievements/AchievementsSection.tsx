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
      className="relative overflow-x-clip bg-[#101114] py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.09]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-72 w-[700px] -translate-x-1/2 rounded-full bg-[#62E6FF]/[0.04] blur-[120px]"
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
          className="corner-frame mb-10 border border-white/[0.12] bg-gradient-to-br from-[#1A1D24] via-[#15181E] to-[#101114] p-8 sm:p-12"
        >
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#62E6FF]">
                <Trophy className="h-4 w-4" />
                <span>Headline Recognition</span>
              </div>
              <div className="font-display text-4xl font-semibold tracking-[-0.04em] text-[#F4F6F8] sm:text-5xl lg:text-6xl">
                <AnimatedCounter
                  target={achievementHeadline.multiplier}
                  duration={900}
                  className="text-[#62E6FF]"
                />
                <span className="ml-2">{achievementHeadline.label}</span>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-5 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#929BA8]">
                Verified Prize Highlight
              </div>
              <div className="mt-2 font-display text-3xl font-medium text-[#F4F6F8]">
                ₹<AnimatedCounter target={50000} duration={1300} />
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#A5B6C8]">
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
              className="group flex flex-col justify-between border border-white/[0.1] bg-[#17191E] p-8 transition-colors hover:border-[#62E6FF]/45"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#62E6FF]">
                    {item.position}
                  </span>
                  {item.year && (
                    <span className="border border-white/12 px-2.5 py-0.5 font-mono text-[10px] text-[#929BA8]">
                      {item.year}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F6F8] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5B6C8]">
                  {item.organization}
                  {item.track ? ` · ${item.track}` : ""}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#929BA8] sm:text-base">
                  {item.description}
                </p>
              </div>

              {item.prize && (
                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#929BA8]">
                    Award
                  </span>
                  <span className="font-mono text-sm font-medium text-[#62E6FF]">
                    {item.prize}
                  </span>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Additional Verified Recognition List */}
        <div className="mt-6 grid gap-px border border-white/[0.09] bg-white/[0.09] md:grid-cols-2">
          {others.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 bg-[#14161B] p-6 sm:p-7"
            >
              <Award className="mt-1 h-5 w-5 shrink-0 text-[#A5B6C8]" />
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#62E6FF]">
                  {item.position}
                </div>
                <h3 className="mt-1 font-display text-xl font-medium text-[#F4F6F8]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#929BA8]">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
