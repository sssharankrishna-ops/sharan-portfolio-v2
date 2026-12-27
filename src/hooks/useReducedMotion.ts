"use client";

import { useEffect, useState } from "react";

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function useIsLowPowerDevice(): boolean {
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 8;
    const isSmallScreen = window.innerWidth < 768;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (cores <= 2 || (typeof mem === "number" && mem <= 2) || isSmallScreen) {
      setLowPower(true);
    }
  }, []);

  return lowPower;
}
