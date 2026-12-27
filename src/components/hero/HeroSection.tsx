"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, FileClock } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroFallbackVisual } from "@/components/three/HeroFallbackVisual";
import { WebGLErrorBoundary } from "@/components/three/WebGLErrorBoundary";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useIsLowPowerDevice, usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const ComputationalNetwork = dynamic(
  () => import("@/components/three/ComputationalNetwork"),
  {
    ssr: false,
    loading: () => <HeroFallbackVisual />,
  }
);

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroSection() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();
  const lowPower = useIsLowPowerDevice();
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (reduced || lowPower) {
      setCanRender3D(false);
      return;
    }
    setCanRender3D(supportsWebGL());
  }, [reduced, lowPower]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[#111315] pb-10 pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-eng-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)]"
      />
      {/* Restrained matte architectural depth behind 3D canvas (no neon glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#181B1D]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-[#E8E5DF]/[0.08]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        {/* Left editorial typography column */}
        <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7">
          {/* Identity eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]"
          >
            <span className="inline-flex items-center gap-2 text-[#B6A58A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B6A58A] animate-pulse-signal" />
              {profile.name}
            </span>
            <span className="h-px w-6 bg-[#E8E5DF]/20" aria-hidden="true" />
            <span className="text-[#87939B]">{profile.shortLocation}</span>
          </motion.div>

          {/* Oversized display headline */}
          <h1 className="font-display text-[clamp(2.55rem,6.2vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.04em] text-[#E8E5DF]">
            {profile.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 1 ? "text-[#9AA5AD]" : "text-[#E8E5DF]"}`}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.08 + i * 0.11,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Role index strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#E8E5DF]/[0.08] py-3.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9AA5AD]"
          >
            {profile.roles.map((role, idx) => (
              <span key={role} className="flex items-center gap-4">
                <span>{role}</span>
                {idx < profile.roles.length - 1 && (
                  <span className="h-1 w-1 rounded-full bg-[#B6A58A]/70" aria-hidden="true" />
                )}
              </span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-[1.7] text-[#87939B] sm:text-[17px]"
          >
            {profile.heroSubheading}
          </motion.p>

          {/* CTA Controls */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 bg-[#E8E5DF] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#111315] transition-colors hover:bg-[#B6A58A]"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton>
              {profile.resumeAvailable ? (
                <a
                  href={profile.resumePath}
                  download="Sharan_Krishna_Resume.pdf"
                  className="inline-flex items-center gap-2.5 border border-[#B6A58A]/45 bg-[#181B1D] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8E5DF] transition-colors hover:border-[#B6A58A] hover:bg-[#25282A] hover:text-[#B6A58A]"
                >
                  <Download className="h-3.5 w-3.5 text-[#B6A58A]" />
                  Download Resume
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 border border-[#E8E5DF]/15 bg-[#181B1D] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8E5DF] transition-colors hover:border-[#B6A58A]/60 hover:text-[#B6A58A]"
                  title="Place Sharan_Krishna_Resume.pdf in public/resume/ and toggle resumeAvailable in src/data/profile.ts"
                >
                  <FileClock className="h-3.5 w-3.5 text-[#B6A58A]" />
                  Request Resume
                </a>
              )}
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right interactive 3D computational network column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative h-[320px] w-full sm:h-[420px] lg:order-2 lg:col-span-5 lg:h-[580px]"
        >
          <div className="corner-frame relative h-full w-full">
            <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
              {canRender3D ? (
                <ComputationalNetwork pointerRef={pointerRef} />
              ) : (
                <HeroFallbackVisual />
              )}
            </WebGLErrorBoundary>

            {/* Minimal technical corner coordinates */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#87939B]/70"
            >
              NET.CORE // 054 NODES
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B6A58A]/80"
            >
              13.0827° N, 80.2707° E
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom telemetry & scroll indicator strip */}
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#87939B]">
          <span>
            <strong className="font-medium text-[#E8E5DF]">2×</strong> State Hackathon Winner
          </span>
          <span className="hidden h-3 w-px bg-[#E8E5DF]/15 sm:inline-block" aria-hidden="true" />
          <span>
            CGPA <strong className="font-medium text-[#E8E5DF]">8.71</strong>
          </span>
          <span className="hidden h-3 w-px bg-[#E8E5DF]/15 sm:inline-block" aria-hidden="true" />
          <span>
            LeetCode <strong className="font-medium text-[#B6A58A]">1802</strong>
          </span>
        </div>

        <a
          href="#about"
          className="group inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#87939B] transition-colors hover:text-[#B6A58A]"
        >
          Scroll to explore
          <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
