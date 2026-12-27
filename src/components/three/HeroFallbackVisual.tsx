"use client";

export function HeroFallbackVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="relative h-[320px] w-[320px] sm:h-[400px] sm:w-[400px] lg:h-[460px] lg:w-[460px]">
        <svg
          viewBox="0 0 460 460"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B6A58A" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#B6A58A" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#111315" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="230" cy="230" r="200" fill="url(#coreGlow)" />

          {/* Orbital ellipses */}
          <ellipse
            cx="230"
            cy="230"
            rx="192"
            ry="76"
            transform="rotate(-24 230 230)"
            stroke="#B6A58A"
            strokeOpacity="0.34"
            strokeWidth="1"
          />
          <ellipse
            cx="230"
            cy="230"
            rx="178"
            ry="108"
            transform="rotate(34 230 230)"
            stroke="#9AA5AD"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle
            cx="230"
            cy="230"
            r="142"
            stroke="#9AA5AD"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Geodesic inner polygon lattice */}
          <polygon
            points="230,132 315,181 315,279 230,328 145,279 145,181"
            stroke="#B6A58A"
            strokeOpacity="0.52"
            strokeWidth="1"
          />
          <polygon
            points="230,164 287,230 230,296 173,230"
            stroke="#E8E5DF"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <line x1="230" y1="132" x2="230" y2="328" stroke="#B6A58A" strokeOpacity="0.2" />
          <line x1="145" y1="181" x2="315" y2="279" stroke="#B6A58A" strokeOpacity="0.2" />
          <line x1="315" y1="181" x2="145" y2="279" stroke="#B6A58A" strokeOpacity="0.2" />

          {/* Outer node connections */}
          <line x1="230" y1="132" x2="122" y2="112" stroke="#9AA5AD" strokeOpacity="0.22" />
          <line x1="315" y1="181" x2="378" y2="152" stroke="#9AA5AD" strokeOpacity="0.22" />
          <line x1="315" y1="279" x2="365" y2="332" stroke="#9AA5AD" strokeOpacity="0.22" />
          <line x1="145" y1="279" x2="88" y2="318" stroke="#9AA5AD" strokeOpacity="0.22" />

          {/* Nodes */}
          <circle cx="230" cy="230" r="8" fill="#B6A58A" />
          <circle cx="230" cy="132" r="3.5" fill="#B6A58A" />
          <circle cx="315" cy="181" r="3.5" fill="#9AA5AD" />
          <circle cx="315" cy="279" r="3.5" fill="#B6A58A" />
          <circle cx="230" cy="328" r="3.5" fill="#9AA5AD" />
          <circle cx="145" cy="279" r="3.5" fill="#B6A58A" />
          <circle cx="145" cy="181" r="3.5" fill="#9AA5AD" />
          <circle cx="122" cy="112" r="3" fill="#B6A58A" />
          <circle cx="378" cy="152" r="3.5" fill="#B6A58A" />
          <circle cx="365" cy="332" r="3" fill="#E8E5DF" />
          <circle cx="88" cy="318" r="3" fill="#9AA5AD" />
        </svg>
      </div>
    </div>
  );
}
