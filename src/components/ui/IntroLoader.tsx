"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

export function IntroLoader() {
  const reduced = usePrefersReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduced) return;
    try {
      const seen = sessionStorage.getItem("sk_v2_intro_seen");
      if (seen) return;
      setShow(true);
      const timer = window.setTimeout(() => {
        setShow(false);
        sessionStorage.setItem("sk_v2_intro_seen", "1");
      }, 950);
      return () => window.clearTimeout(timer);
    } catch {
      // sessionStorage unavailable
    }
  }, [reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101114]"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-semibold tracking-[-0.04em] text-[#F4F6F8]"
            >
              SK<span className="text-[#62E6FF]">.</span>
            </motion.div>
            <div className="h-[1px] w-40 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#62E6FF]"
              />
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.35 }}
              className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#929BA8]"
            >
              Portfolio V2 · Chennai
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
