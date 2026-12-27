"use client";

import type { Project } from "@/types";

interface ProjectVisualProps {
  theme: Project["visualTheme"];
  className?: string;
}

/**
 * Crisp architectural schematics representing each project's verified system pipeline.
 * Clearly labeled as schematics rather than fabricated application screenshots.
 */
export function ProjectVisual({ theme, className = "" }: ProjectVisualProps) {
  return (
    <div
      className={`relative overflow-hidden border border-white/[0.08] bg-[#101114] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-eng-grid-fine opacity-60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-3 z-10 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#929BA8]/80"
      >
        SYSTEM SCHEMATIC
      </div>

      {theme === "focusguard" && (
        <svg viewBox="0 0 640 360" className="relative h-full w-full" fill="none">
          <defs>
            <radialGradient id="fgGlow" cx="50%" cy="50%" r="45%">
              <stop offset="0%" stopColor="#62E6FF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#101114" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#fgGlow)" />

          {/* Camera bounding frame */}
          <rect x="82" y="72" width="248" height="216" stroke="#62E6FF" strokeOpacity="0.35" strokeDasharray="6 4" />
          <path d="M82 104V72H114M298 72H330V104M330 256V288H298M114 288H82V256" stroke="#62E6FF" strokeWidth="1.8" />

          {/* Stylized driver vision landmark mesh */}
          <ellipse cx="206" cy="176" rx="54" ry="70" stroke="#A5B6C8" strokeOpacity="0.45" strokeWidth="1.2" />
          <ellipse cx="184" cy="158" rx="11" ry="5.5" stroke="#62E6FF" strokeWidth="1.4" />
          <ellipse cx="228" cy="158" rx="11" ry="5.5" stroke="#62E6FF" strokeWidth="1.4" />
          <line x1="206" y1="158" x2="206" y2="192" stroke="#A5B6C8" strokeOpacity="0.55" />
          <path d="M188 210 Q206 220 224 210" stroke="#62E6FF" strokeOpacity="0.7" strokeWidth="1.2" />
          {/* Head pose vector */}
          <line x1="206" y1="176" x2="254" y2="146" stroke="#62E6FF" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="254" cy="146" r="3" fill="#62E6FF" />

          {/* Signal connectors to pipeline nodes */}
          <path d="M330 120 H405" stroke="#62E6FF" strokeOpacity="0.5" />
          <path d="M330 180 H405" stroke="#A5B6C8" strokeOpacity="0.4" />
          <path d="M330 240 H405" stroke="#A5B6C8" strokeOpacity="0.4" />

          {/* Pipeline boxes */}
          {[
            { y: 98, title: "OPENCV STREAM", sub: "5 Safety Cues", active: true },
            { y: 158, title: "FASTAPI / WS", sub: "Live Alerts", active: false },
            { y: 218, title: "SQLITE + REACT", sub: "Logs & Dashboard", active: false },
          ].map((node) => (
            <g key={node.title}>
              <rect
                x="405"
                y={node.y}
                width="168"
                height="44"
                fill="#17191E"
                stroke={node.active ? "#62E6FF" : "rgba(255,255,255,0.16)"}
              />
              <text x="421" y={node.y + 19} fill="#F4F6F8" fontSize="11" fontFamily="monospace" letterSpacing="1.4">
                {node.title}
              </text>
              <text x="421" y={node.y + 34} fill={node.active ? "#62E6FF" : "#929BA8"} fontSize="9.5" fontFamily="monospace">
                {node.sub}
              </text>
            </g>
          ))}
        </svg>
      )}

      {theme === "kaaval" && (
        <svg viewBox="0 0 640 360" className="relative h-full w-full" fill="none">
          <defs>
            <radialGradient id="kvGlow" cx="62%" cy="50%" r="48%">
              <stop offset="0%" stopColor="#62E6FF" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#101114" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#kvGlow)" />

          {/* Input stage blocks */}
          <rect x="64" y="106" width="128" height="58" fill="#17191E" stroke="rgba(255,255,255,0.18)" />
          <text x="80" y="131" fill="#F4F6F8" fontSize="10.5" fontFamily="monospace" letterSpacing="1">DEGRADED CCTV</text>
          <text x="80" y="148" fill="#929BA8" fontSize="9" fontFamily="monospace">Reconstruction Concept</text>

          <rect x="64" y="196" width="128" height="58" fill="#17191E" stroke="rgba(255,255,255,0.18)" />
          <text x="80" y="221" fill="#F4F6F8" fontSize="10.5" fontFamily="monospace" letterSpacing="1">AGE PROGRESSION</text>
          <text x="80" y="238" fill="#929BA8" fontSize="9" fontFamily="monospace">StyleGAN Design</text>

          <path d="M192 135 H246 V180 H290" stroke="#A5B6C8" strokeOpacity="0.45" />
          <path d="M192 225 H246 V180 H290" stroke="#A5B6C8" strokeOpacity="0.45" />

          {/* Embedding space / FAISS vector constellation */}
          <circle cx="436" cy="180" r="108" stroke="#62E6FF" strokeOpacity="0.22" strokeDasharray="3 5" />
          <circle cx="436" cy="180" r="68" stroke="#A5B6C8" strokeOpacity="0.22" />
          <rect x="290" y="154" width="60" height="52" fill="#17191E" stroke="#62E6FF" />
          <text x="303" y="177" fill="#62E6FF" fontSize="10" fontFamily="monospace">FAISS</text>
          <text x="301" y="192" fill="#929BA8" fontSize="8.5" fontFamily="monospace">INDEX</text>

          <line x1="350" y1="180" x2="436" y2="180" stroke="#62E6FF" strokeOpacity="0.55" />

          {/* Nearest neighbor vector nodes */}
          {[
            [436, 180, true],
            [474, 148, true],
            [412, 128, false],
            [492, 206, false],
            [396, 224, false],
            [456, 250, false],
            [518, 162, false],
          ].map(([cx, cy, hit], idx) => (
            <g key={idx}>
              {hit && <line x1="436" y1="180" x2={Number(cx)} y2={Number(cy)} stroke="#62E6FF" strokeWidth="1.2" />}
              <circle
                cx={Number(cx)}
                cy={Number(cy)}
                r={hit ? 5.5 : 3.2}
                fill={hit ? "#62E6FF" : "#A5B6C8"}
                fillOpacity={hit ? 0.95 : 0.55}
              />
            </g>
          ))}
          <text x="394" y="314" fill="#62E6FF" fontSize="9.5" fontFamily="monospace" letterSpacing="1.6">
            DEEP EMBEDDING SEARCH
          </text>
        </svg>
      )}

      {theme === "memora" && (
        <svg viewBox="0 0 640 360" className="relative h-full w-full" fill="none">
          <defs>
            <radialGradient id="mmGlow" cx="35%" cy="50%" r="45%">
              <stop offset="0%" stopColor="#62E6FF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#101114" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#mmGlow)" />

          {/* Fast-weight associative matrix grid */}
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 6 }).map((_, c) => {
              const intensities = [
                0.85, 0.22, 0.14, 0.62, 0.18, 0.08,
                0.15, 0.72, 0.3, 0.12, 0.44, 0.2,
                0.32, 0.18, 0.92, 0.24, 0.14, 0.5,
                0.56, 0.14, 0.2, 0.68, 0.35, 0.16,
                0.12, 0.42, 0.16, 0.28, 0.88, 0.25,
                0.22, 0.1, 0.48, 0.14, 0.26, 0.64,
              ];
              const op = intensities[r * 6 + c] ?? 0.2;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={92 + c * 36}
                  y={74 + r * 36}
                  width="30"
                  height="30"
                  fill="#62E6FF"
                  fillOpacity={op * 0.45}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="0.7"
                />
              );
            })
          )}
          <text x="92" y="314" fill="#929BA8" fontSize="9.5" fontFamily="monospace" letterSpacing="1.5">
            W(t) FAST-WEIGHT MATRIX
          </text>

          {/* Interference / retrieval curve panel */}
          <rect x="358" y="88" width="212" height="184" fill="#17191E" stroke="rgba(255,255,255,0.14)" />
          <text x="376" y="114" fill="#F4F6F8" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
            TEST-TIME ADAPTATION
          </text>
          {/* Baseline axes */}
          <path d="M380 236 H548 M380 236 V136" stroke="rgba(255,255,255,0.18)" />
          {/* Clean curve vs interference curve */}
          <path
            d="M380 218 C420 202, 456 156, 546 146"
            stroke="#62E6FF"
            strokeWidth="2"
          />
          <path
            d="M380 218 C420 206, 464 188, 546 214"
            stroke="#A5B6C8"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x="380" y="256" fill="#62E6FF" fontSize="9" fontFamily="monospace">
            BDH / BDH-CQ CONCEPT
          </text>
        </svg>
      )}

      {theme === "byte2beat" && (
        <svg viewBox="0 0 640 360" className="relative h-full w-full" fill="none">
          <defs>
            <radialGradient id="bbGlow" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="#62E6FF" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#101114" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#bbGlow)" />

          {/* Clean ECG-inspired waveform rail */}
          <path
            d="M48 182 H152 L172 182 L188 142 L206 232 L226 106 L246 214 L264 182 H356 L372 158 L392 182 H592"
            stroke="#62E6FF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M48 182 H592"
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="4 6"
          />

          {/* Three compact model-workflow cards along bottom */}
          {[
            { x: 64, label: "PATIENT DATA", value: "Tabular Input" },
            { x: 244, label: "TUNING SCRIPT", value: "HP Search" },
            { x: 424, label: "STREAMLIT APP", value: "Risk Output" },
          ].map((b, i) => (
            <g key={b.label}>
              <rect
                x={b.x}
                y="258"
                width="152"
                height="50"
                fill="#17191E"
                stroke={i === 1 ? "#62E6FF" : "rgba(255,255,255,0.16)"}
              />
              <text x={b.x + 14} y="279" fill="#929BA8" fontSize="9" fontFamily="monospace" letterSpacing="1.2">
                {b.label}
              </text>
              <text x={b.x + 14} y="296" fill={i === 1 ? "#62E6FF" : "#F4F6F8"} fontSize="11" fontFamily="monospace">
                {b.value}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
