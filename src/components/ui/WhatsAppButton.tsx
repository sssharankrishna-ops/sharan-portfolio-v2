"use client";

import { getWhatsAppUrl, whatsappConfig } from "@/data/social";

interface WhatsAppIconProps {
  className?: string;
}

/** Official recognizable WhatsApp speech-bubble + handset mark */
export function WhatsAppIcon({ className = "h-5 w-5" }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34a9.97 9.97 0 0 0 4.92 1.29h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.56 2 12.04 2Zm0 18.26h-.01a8.29 8.29 0 0 1-4.23-1.16l-.3-.18-3.04.8.81-2.96-.2-.31a8.24 8.24 0 0 1-1.27-4.43c0-4.57 3.72-8.29 8.29-8.29 2.21 0 4.29.86 5.86 2.43a8.23 8.23 0 0 1 2.42 5.86c0 4.57-3.72 8.29-8.29 8.29Zm4.55-6.21c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.56.13-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43l-.48-.01c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08s.89 2.41 1.02 2.58c.13.17 1.76 2.69 4.26 3.77.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

export function WhatsAppFloatingButton() {
  const url = getWhatsAppUrl();

  return (
    <div className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsappConfig.tooltip}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#B6A58A]/55 bg-[#181B1D] text-[#B6A58A] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#B6A58A] hover:bg-[#B6A58A] hover:text-[#111315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6A58A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111315] sm:h-[52px] sm:w-[52px]"
      >
        <WhatsAppIcon className="h-[22px] w-[22px] transition-transform duration-300 group-hover:scale-105 sm:h-6 sm:w-6" />

        {/* Subtle tooltip on hover / keyboard focus (hidden on touch/xs clutter) */}
        <span
          role="tooltip"
          className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap border border-[#B6A58A]/35 bg-[#181B1D] px-3 py-1.5 font-mono text-[10.5px] tracking-[0.08em] text-[#E8E5DF] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:inline-block"
        >
          {whatsappConfig.tooltip}
        </span>
      </a>
    </div>
  );
}
