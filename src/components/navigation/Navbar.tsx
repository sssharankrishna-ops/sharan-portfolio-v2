"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const SECTION_IDS = navItems.map((n) => n.id);

export function Navbar() {
  const activeId = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <nav
            aria-label="Primary navigation"
            className={cn(
              "flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6",
              scrolled
                ? "border-white/12 bg-[#14161B]/88 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
                : "border-transparent bg-transparent"
            )}
          >
            {/* Brand */}
            <a
              href="#home"
              className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.04em] text-[#F4F6F8]"
              aria-label="Sharan Krishna S S — Home"
            >
              <span className="transition-colors group-hover:text-[#62E6FF]">
                {profile.monogram.replace(".", "")}
              </span>
              <span className="text-[#62E6FF]">.</span>
              <span className="hidden font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-[#929BA8] xl:inline">
                Eng / AI
              </span>
            </a>

            {/* Desktop Nav */}
            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={cn(
                        "relative rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                        isActive
                          ? "text-[#F4F6F8]"
                          : "text-[#929BA8] hover:text-[#F4F6F8]"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 -z-10 rounded-full border border-[#62E6FF]/35 bg-[#62E6FF]/10"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right Status + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F6F8] transition-colors hover:border-[#62E6FF]/50 hover:text-[#62E6FF] sm:inline-flex"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#62E6FF] animate-pulse-signal" />
                Connect
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#17191E]/80 text-[#F4F6F8] transition-colors hover:border-[#62E6FF]/50 lg:hidden"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#101114]/98 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-white/[0.07]">
              {navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * idx, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-2xl font-medium tracking-[-0.02em] transition-colors",
                        isActive ? "text-[#62E6FF]" : "text-[#F4F6F8] hover:text-[#62E6FF]"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] tracking-[0.2em] text-[#929BA8]">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#929BA8]">
              <span>{profile.shortLocation}</span>
              <a
                href={`mailto:${profile.email}`}
                className="text-[#62E6FF]"
              >
                Email
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
