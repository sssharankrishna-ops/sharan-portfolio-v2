"use client";

import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { navItems, profile } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.09] bg-[#101114] pb-10 pt-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 pb-12 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              href="/#home"
              className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#F4F6F8]"
            >
              SK<span className="text-[#62E6FF]">.</span>
            </Link>
            <p className="mt-3 font-display text-lg text-[#F4F6F8]">
              {profile.shortName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#929BA8]">
              Designed with curiosity. Built with purpose.
            </p>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-4">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#929BA8]">
              Navigation
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/${item.href}`}
                    className="font-mono text-xs text-[#A5B6C8] transition-colors hover:text-[#62E6FF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to Top */}
          <div className="flex flex-col items-start gap-5 md:col-span-3 md:items-end">
            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#17191E] text-[#A5B6C8] transition-colors hover:border-[#62E6FF] hover:text-[#62E6FF]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#17191E] text-[#A5B6C8] transition-colors hover:border-[#62E6FF] hover:text-[#62E6FF]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#17191E] text-[#A5B6C8] transition-colors hover:border-[#62E6FF] hover:text-[#62E6FF]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#A5B6C8] transition-colors hover:text-[#62E6FF]"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#929BA8]">
          <span>© {currentYear} {profile.shortName}. All rights reserved.</span>
          <span>{profile.shortLocation}</span>
        </div>
      </div>
    </footer>
  );
}
