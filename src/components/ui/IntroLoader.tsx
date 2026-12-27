"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const MILESTONES = [
  { key: "init", label: "INITIALIZING EXPERIENCE", lines: ["INITIALIZING", "EXPERIENCE"] },
  { key: "interface", label: "PREPARING INTERFACE", lines: ["PREPARING", "INTERFACE"] },
  { key: "projects", label: "LOADING PROJECTS", lines: ["LOADING", "PROJECTS"] },
  { key: "visual", label: "ESTABLISHING VISUAL SYSTEM", lines: ["ESTABLISHING", "VISUAL SYSTEM"] },
] as const;

const TOTAL_STAGES = MILESTONES.length;
const SESSION_KEY = "sk_v2_signature_seen";
const EASE_SIGNATURE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Lightweight 60fps 2D Canvas rendering subtle undulating champagne particle
 * terrain waves sweeping along the lower corners (no extra WebGL context).
 */
function ParticleWaveCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const startTime = performance.now();

    const draw = (now: number) => {
      const t = (now - startTime) * 0.00055;
      ctx.clearRect(0, 0, width, height);

      // Subtle curved wireframe ribbon contours beneath particles
      const layers = width < 640 ? 11 : 16;
      const cols = width < 640 ? 58 : 112;

      for (let layer = 0; layer < layers; layer++) {
        const layerNorm = layer / (layers - 1);
        const depthFade = Math.sin(layerNorm * Math.PI) * 0.55 + 0.15;

        // Draw faint sweeping ridge line for every 3rd layer
        if (layer % 3 === 0) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(182, 165, 138, ${0.045 * depthFade})`;
          ctx.lineWidth = 0.8;
        }

        for (let col = 0; col <= cols; col++) {
          const u = col / cols; // 0..1 across viewport
          const x = u * width;

          // Symmetrical valley dip in the center so progress rail stays crisp
          const edgeLift = Math.pow(Math.abs(u - 0.5) * 2, 1.85);
          const ridgeHeight = width < 640 ? 92 : 165;
          const baseY = height * 0.96 - edgeLift * ridgeHeight;

          const waveA =
            Math.sin(u * 6.5 + t * 1.15 + layer * 0.28) * (18 + edgeLift * 24);
          const waveB =
            Math.cos(u * 11.2 - t * 0.85 + layer * 0.42) * (7 + edgeLift * 14);
          const depthOffset = (layerNorm - 0.5) * (width < 640 ? 48 : 88);

          const y = baseY + waveA + waveB + depthOffset * 0.72;

          if (layer % 3 === 0) {
            if (col === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          // Particle intensity peaks cleanly on wave crests & outer flanks
          const crestBoost = Math.max(0, 1 - Math.abs(waveA) / 48);
          const alpha =
            (0.08 + edgeLift * 0.62 + crestBoost * 0.18) *
            depthFade *
            (0.45 + 0.55 * Math.sin(col * 0.7 + layer * 1.3));

          if (alpha > 0.09) {
            const isBright = (col + layer * 7) % 13 === 0;
            ctx.fillStyle = isBright
              ? `rgba(232, 224, 206, ${Math.min(0.9, alpha * 1.25)})`
              : `rgba(182, 165, 138, ${Math.min(0.72, alpha)})`;
            const radius = isBright ? 1.45 : 0.9 + edgeLift * 0.45;
            ctx.fillRect(x, y, radius, radius);
          }
        }

        if (layer % 3 === 0) {
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/**
 * THE SIGNATURE PROTOCOL — Refined Editorial Orbital Loading Screen
 * Driven strictly by real browser readiness milestones:
 *  1. Client hydration initialized
 *  2. Interface DOM & hero/project nodes mounted
 *  3. Fonts loaded (`document.fonts.ready`)
 *  4. Full window load (`window.load`)
 */
export function IntroLoader() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"assembling" | "anchoring" | "exiting">("assembling");
  const [completedCount, setCompletedCount] = useState(1);
  const dismissedRef = useRef(false);

  useEffect(() => {
    if (pathname !== "/" || reduced) return;

    let alreadySeen = false;
    try {
      alreadySeen = Boolean(sessionStorage.getItem(SESSION_KEY));
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    let cancelled = false;
    const mountTime = performance.now();
    const minDisplayMs = 1350; // Keeps the orbital assembly legible on fast localhost loads
    const timers: {
      exitDelay?: number;
      anchor?: number;
      finish?: number;
      maxGuard?: number;
      completeFallback?: number;
    } = {};
    let rafId = 0;

    setVisible(true);
    setPhase("assembling");
    setCompletedCount(1);

    const flags = {
      interfaceReady: false,
      projectsReady: false,
      visualReady: false,
    };

    const triggerExit = () => {
      if (cancelled || dismissedRef.current) return;
      dismissedRef.current = true;
      if (timers.maxGuard !== undefined) window.clearTimeout(timers.maxGuard);

      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Storage unavailable
      }

      const elapsed = performance.now() - mountTime;
      const waitRemaining = Math.max(0, minDisplayMs - elapsed);

      timers.exitDelay = window.setTimeout(() => {
        if (cancelled) return;
        setPhase("anchoring");
        timers.anchor = window.setTimeout(() => {
          if (cancelled) return;
          setPhase("exiting");
          timers.finish = window.setTimeout(() => {
            if (cancelled) return;
            setVisible(false);
            window.dispatchEvent(new CustomEvent("sk:intro-complete"));
          }, 560);
        }, 280);
      }, waitRemaining);
    };

    const syncProgress = () => {
      if (cancelled || dismissedRef.current) return;
      const count =
        1 +
        (flags.interfaceReady ? 1 : 0) +
        (flags.projectsReady ? 1 : 0) +
        (flags.visualReady ? 1 : 0);
      setCompletedCount(count);
      if (count >= TOTAL_STAGES) {
        triggerExit();
      }
    };

    // Stage 2: DOM structure committed
    rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      flags.interfaceReady = true;
      syncProgress();
    });

    // Stage 3: Projects section mounted & fonts ready
    const checkFontsAndProjects = () => {
      const hasProjects = Boolean(document.getElementById("projects"));
      if (hasProjects || document.readyState !== "loading") {
        flags.projectsReady = true;
        syncProgress();
      }
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (cancelled) return;
          checkFontsAndProjects();
        })
        .catch(() => {
          if (cancelled) return;
          checkFontsAndProjects();
        });
    } else {
      checkFontsAndProjects();
    }

    // Stage 4: Full window load
    const onLoad = () => {
      if (cancelled) return;
      flags.interfaceReady = true;
      flags.projectsReady = true;
      flags.visualReady = true;
      syncProgress();
    };

    if (document.readyState === "complete") {
      timers.completeFallback = window.setTimeout(onLoad, 420);
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Hard ceiling so slow external networks never trap visitors
    timers.maxGuard = window.setTimeout(triggerExit, 2800);

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      window.cancelAnimationFrame(rafId);
      if (timers.completeFallback !== undefined) window.clearTimeout(timers.completeFallback);
      if (timers.exitDelay !== undefined) window.clearTimeout(timers.exitDelay);
      if (timers.anchor !== undefined) window.clearTimeout(timers.anchor);
      if (timers.finish !== undefined) window.clearTimeout(timers.finish);
      if (timers.maxGuard !== undefined) window.clearTimeout(timers.maxGuard);
    };
  }, [pathname, reduced]);

  const ratio = completedCount / TOTAL_STAGES;
  const percentage = Math.round(ratio * 100);
  const activeStageIdx = Math.min(completedCount - 1, TOTAL_STAGES - 1);
  const activeLabel = MILESTONES[activeStageIdx].label;
  const retracting = phase === "anchoring" || phase === "exiting";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="signature-protocol-loader"
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio, ${percentage}% complete`}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{
            clipPath:
              phase === "exiting"
                ? "inset(0% 0% 100% 0%)"
                : "inset(0% 0% 0% 0%)",
          }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.56, ease: EASE_SIGNATURE },
          }}
          transition={{ duration: 0.56, ease: EASE_SIGNATURE }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#0E0D0C] px-5 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-9"
        >
          {/* Warm soft obsidian radial depth centered behind monogram */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 52% 46% at 50% 44%, rgba(182,165,138,0.085) 0%, rgba(17,19,21,0.4) 52%, rgba(11,10,9,0.96) 100%)",
            }}
          />

          {/* Subtle flowing champagne particle terrain waves along bottom flanks */}
          <ParticleWaveCanvas active={visible} />

          {/* Architectural hairline coordinate grid overlay */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            viewBox="0 0 1440 810"
            fill="none"
          >
            {/* Horizontal precision guides */}
            <line x1="0" y1="184" x2="1440" y2="184" stroke="#E8E5DF" strokeOpacity="0.045" />
            <line x1="0" y1="358" x2="1440" y2="358" stroke="#B6A58A" strokeOpacity="0.14" />
            {/* Vertical precision guides */}
            <line x1="720" y1="0" x2="720" y2="540" stroke="#B6A58A" strokeOpacity="0.13" />
            <line x1="280" y1="0" x2="280" y2="520" stroke="#E8E5DF" strokeOpacity="0.035" />
            <line x1="1160" y1="0" x2="1160" y2="520" stroke="#E8E5DF" strokeOpacity="0.035" />
            {/* Champagne intersection nodes */}
            <circle cx="280" cy="358" r="2.6" fill="#E4D1B1" fillOpacity="0.8" />
            <circle cx="1160" cy="358" r="2.6" fill="#E4D1B1" fillOpacity="0.8" />
            <circle cx="430" cy="184" r="2" fill="#B6A58A" fillOpacity="0.65" />
            <circle cx="1010" cy="184" r="2" fill="#B6A58A" fillOpacity="0.65" />
            <circle cx="720" cy="136" r="2.4" fill="#E4D1B1" fillOpacity="0.85" />
          </svg>

          {/* Top Micro-Header Bar */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: retracting ? 0 : 1, y: retracting ? -6 : 0 }}
            transition={{ duration: 0.35, ease: EASE_SIGNATURE }}
            className="relative z-10 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#9AA5AD]"
          >
            <div className="flex items-center gap-3.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B6A58A]" aria-hidden="true" />
              <span className="text-[#E8E5DF]/92">Portfolio V2.0</span>
              <span
                className="hidden h-px w-24 bg-gradient-to-r from-[#B6A58A]/55 to-transparent sm:inline-block"
                aria-hidden="true"
              />
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <span className="hidden text-[#9AA5AD] sm:inline">
                Build <span className="mx-1 text-[#B6A58A]">•</span> Innovate{" "}
                <span className="mx-1 text-[#B6A58A]">•</span> Inspire
              </span>
              <span
                aria-hidden="true"
                className="font-display text-sm font-bold italic tracking-[-0.12em] text-[#C9B99F]"
              >
                {"//"}
              </span>
            </div>
          </motion.div>

          {/* Center Orbital Ring Assembly + SK. Monogram + Identity */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
            <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[360px] sm:w-[360px]">
              <motion.svg
                viewBox="0 0 420 420"
                className="absolute inset-0 h-full w-full overflow-visible"
                fill="none"
                aria-hidden="true"
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{
                  scale: retracting ? 0.88 : 1,
                  opacity: retracting ? 0 : 1,
                }}
                transition={{ duration: retracting ? 0.34 : 0.65, ease: EASE_SIGNATURE }}
              >
                <defs>
                  <linearGradient id="orbitGold" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8F7D63" stopOpacity="0.25" />
                    <stop offset="48%" stopColor="#D8C3A0" stopOpacity="0.95" />
                    <stop offset="76%" stopColor="#F5E8CE" stopOpacity="1" />
                    <stop offset="100%" stopColor="#B6A58A" stopOpacity="0.3" />
                  </linearGradient>
                  <radialGradient id="glintFlare" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF5E1" stopOpacity="1" />
                    <stop offset="30%" stopColor="#DFC69D" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#B6A58A" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Far outer delicate dotted halo */}
                <motion.circle
                  cx="210"
                  cy="210"
                  r="192"
                  stroke="#B6A58A"
                  strokeOpacity="0.22"
                  strokeWidth="0.9"
                  strokeDasharray="1.5 6"
                  initial={{ opacity: 0, rotate: -12 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  style={{ originX: "210px", originY: "210px" }}
                  transition={{ duration: 0.85, ease: EASE_SIGNATURE }}
                />

                {/* Outer solid fine ring */}
                <motion.circle
                  cx="210"
                  cy="210"
                  r="152"
                  stroke="#B6A58A"
                  strokeOpacity="0.36"
                  strokeWidth="0.9"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: EASE_SIGNATURE }}
                />

                {/* Inner concentric ring */}
                <motion.circle
                  cx="210"
                  cy="210"
                  r="134"
                  stroke="#87939B"
                  strokeOpacity="0.26"
                  strokeWidth="0.75"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.08, ease: EASE_SIGNATURE }}
                />

                {/* Subtle axis crosshair ticks */}
                <line x1="210" y1="6" x2="210" y2="112" stroke="#B6A58A" strokeOpacity="0.32" strokeWidth="0.8" />
                <line x1="210" y1="308" x2="210" y2="414" stroke="#B6A58A" strokeOpacity="0.32" strokeWidth="0.8" />
                <circle cx="210" cy="58" r="2.2" fill="#E8D7B9" />
                <circle cx="210" cy="76" r="1.8" fill="#B6A58A" fillOpacity="0.85" />
                <circle cx="210" cy="362" r="1.9" fill="#B6A58A" fillOpacity="0.85" />

                {/* Signature diagonal elliptical champagne orbit */}
                <g transform="rotate(-29 210 210)">
                  <motion.ellipse
                    cx="210"
                    cy="210"
                    rx="184"
                    ry="54"
                    stroke="url(#orbitGold)"
                    strokeWidth="1.4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.95, delay: 0.12, ease: EASE_SIGNATURE }}
                  />
                  {/* Second subtle hairline echo ellipse */}
                  <motion.ellipse
                    cx="210"
                    cy="210"
                    rx="174"
                    ry="49"
                    stroke="#B6A58A"
                    strokeOpacity="0.2"
                    strokeWidth="0.7"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                  />
                  {/* Orbiting champagne specular glint flare */}
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.35, 1, 0.45] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <circle cx="364" cy="182" r="16" fill="url(#glintFlare)" />
                    <circle cx="364" cy="182" r="2.3" fill="#FFF7E6" />
                  </motion.g>
                  {/* Secondary left glint */}
                  <circle cx="58" cy="238" r="11" fill="url(#glintFlare)" opacity="0.65" />
                  <circle cx="58" cy="238" r="1.6" fill="#F5E8CE" />
                </g>

                {/* Left horizontal flare node */}
                <circle cx="64" cy="210" r="10" fill="url(#glintFlare)" opacity="0.55" />
                <circle cx="64" cy="210" r="1.8" fill="#F5E8CE" />
              </motion.svg>

              {/* Center Bold Warm Ivory SK. Monogram */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  scale: phase === "anchoring" ? 1.06 : phase === "exiting" ? 0.96 : 1,
                  y: phase === "exiting" ? -14 : 0,
                }}
                transition={{ duration: 0.44, ease: EASE_SIGNATURE }}
                className="relative flex select-none items-baseline"
              >
                <span className="overflow-hidden">
                  <motion.span
                    initial={{ y: "90%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: EASE_SIGNATURE }}
                    className="inline-block font-display text-[4.5rem] font-medium leading-none tracking-[-0.04em] text-[#EAE4D9] sm:text-[6.2rem]"
                  >
                    SK
                  </motion.span>
                </span>
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.34, delay: 0.32, ease: EASE_SIGNATURE }}
                  className="ml-1.5 inline-block h-3 w-3 rounded-full bg-[#CBB188] sm:h-4 sm:w-4"
                  style={{ boxShadow: "0 0 14px rgba(203, 177, 136, 0.55)" }}
                  aria-hidden="true"
                />
              </motion.div>
            </div>

            {/* Identity Block */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: retracting ? 0 : 1, y: retracting ? 8 : 0 }}
              transition={{ duration: 0.42, delay: retracting ? 0 : 0.22, ease: EASE_SIGNATURE }}
              className="mt-2 flex flex-col items-center text-center sm:mt-4"
            >
              <div className="font-display text-lg font-medium uppercase tracking-[0.34em] text-[#EAE4D9] sm:text-[1.45rem]">
                Sharan Krishna S S
              </div>

              <div className="mt-3 flex items-center gap-3.5 sm:gap-5">
                <span className="h-px w-8 bg-[#B6A58A]/55 sm:w-16" aria-hidden="true" />
                <span className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-[#9AA5AD] sm:text-[11px]">
                  Computer Science &amp; Engineering
                </span>
                <span className="h-px w-8 bg-[#B6A58A]/55 sm:w-16" aria-hidden="true" />
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.26em] text-[#CBB188]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chennai, India</span>
              </div>
            </motion.div>
          </div>

          {/* Bottom Champagne Progress Bar & 4-Step Milestone Stepper */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: retracting ? 0 : 1, y: retracting ? 10 : 0 }}
            transition={{ duration: 0.38, ease: EASE_SIGNATURE }}
            className="relative z-10 mx-auto w-full max-w-[660px] pb-2 sm:pb-4"
          >
            {/* Stage label & tabular percentage */}
            <div className="mb-2.5 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]">
              <span className="flex items-center gap-2.5 truncate text-[#E8E5DF]/92">
                <span className="font-display text-xs font-bold italic tracking-[-0.12em] text-[#C9B99F]">
                  {"//"}
                </span>
                <span className="truncate">{activeLabel}</span>
              </span>
              <span className="shrink-0 tabular-nums text-[#E8E5DF]">
                {percentage}%
              </span>
            </div>

            {/* Luminous Champagne Measurement Rail */}
            <div className="relative h-[4px] w-full rounded-full bg-[#25282A]/90">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.45, ease: EASE_SIGNATURE }}
                className="relative h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #9A8567 0%, #CBB188 55%, #F2DFC0 100%)",
                  boxShadow: "0 0 12px rgba(212, 185, 141, 0.4)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#FFF4DC]"
                  style={{ boxShadow: "0 0 10px 2px rgba(235, 206, 158, 0.85)" }}
                />
              </motion.div>
            </div>

            {/* Connected 4-Milestone Stepper */}
            <div className="relative mt-6 grid grid-cols-4 gap-2 sm:mt-7">
              {/* Connecting horizontal rail */}
              <div
                aria-hidden="true"
                className="absolute left-[12.5%] right-[12.5%] top-[5px] h-px bg-[#E8E5DF]/14"
              />
              {MILESTONES.map((step, idx) => {
                const isActive = idx === activeStageIdx;
                const isDone = idx < activeStageIdx;
                return (
                  <div key={step.key} className="relative flex flex-col items-center text-center">
                    <span
                      aria-hidden="true"
                      className={`relative z-10 h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                        isActive
                          ? "bg-[#F5E4C5]"
                          : isDone
                            ? "bg-[#B6A58A]"
                            : "bg-[#4A4E52]"
                      }`}
                      style={
                        isActive
                          ? { boxShadow: "0 0 12px 3px rgba(226, 198, 152, 0.72)" }
                          : undefined
                      }
                    />
                    <span
                      className={`mt-2.5 font-mono text-[8.5px] uppercase leading-[1.38] tracking-[0.14em] transition-colors sm:text-[9.5px] ${
                        isActive
                          ? "text-[#EAE4D9]"
                          : isDone
                            ? "text-[#B6A58A]/90"
                            : "text-[#87939B]/75"
                      }`}
                    >
                      <span className="block">{step.lines[0]}</span>
                      <span className="block">{step.lines[1]}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
