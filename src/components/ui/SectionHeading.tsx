"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "between";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-14 md:mb-20 ${
        align === "between"
          ? "grid gap-6 md:grid-cols-12 md:items-end"
          : "max-w-3xl"
      } ${className}`}
    >
      <div className={align === "between" ? "md:col-span-7" : ""}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#87939B]"
        >
          <span className="text-[#B6A58A]">{index}</span>
          <span className="h-px w-8 bg-[#E8E5DF]/15" aria-hidden="true" />
          <span>{eyebrow}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl font-medium tracking-[-0.03em] text-[#E8E5DF] sm:text-4xl lg:text-5xl lg:leading-[1.08]"
        >
          {title}
        </motion.h2>
      </div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className={`text-sm leading-relaxed text-[#87939B] sm:text-base ${
            align === "between" ? "md:col-span-5 md:max-w-md md:justify-self-end" : "mt-5 max-w-2xl"
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
