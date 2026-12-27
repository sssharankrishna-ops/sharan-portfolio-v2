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
      className={`relative overflow-hidden border border-[#E8E5DF]/[0.08] bg-[#111315] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-eng-grid-fine opacity-60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-3 z-10 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#87939B]/80"
      >
        SYSTEM SCHEMATIC
      </div>

      {theme === "focusguard" && (
        <svg viewBox="0 0 640 360" className="relative h-full w-full" fill="none">
          <defs>
            <radialGradient id="fgGlow" cx="50%" cy="50%" r="45%">
              <stop offset="0%" stopColor="#B6A58A" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#111315" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#fgGlow)" />

          {/* Camera bounding frame */}
          <rect x="82" y="72" width="248" height="216" stroke="#B6A58A" strokeOpacity="0.35" strokeDasharray="6 4" />
          <path d="M82 104V72H114M298 72H330V104M330 256V288H298M114 288H82V256" stroke="#B6A58A" strokeWidth="1.8" />

          {/* Stylized driver vision landmark mesh */}
          <ellipse cx="206" cy="176" rx="54" ry="70" stroke="#9AA5AD" strokeOpacity="0.45" strokeWidth="1.2" />
          <ellipse cx="184" cy="158" rx="11" ry="5.5" stroke="#B6A58A" strokeWidth="1.4" />
          <ellipse cx="228" cy="158" rx="11" ry="5.5" stroke="#B6A58A" strokeWidth="1.4" />
          <line x1="206" y1="158" x2="206" y2="192" stroke="#9AA5AD" strokeOpacity="0.55" />
          <path d="M188 210 Q206 220 224 210" stroke="#B6A58A" strokeOpacity="0.7" strokeWidth="1.2" />
          {/* Head pose vector */}
          <line x1="206" y1="176" x2="254" y2="146" stroke="#B6A58A" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="254" cy="146" r="3" fill="#B6A58A" />

          {/* Signal connectors to pipeline nodes */}
          <path d="M330 120 H405" stroke="#B6A58A" strokeOpacity="0.5" />
          <path d="M330 180 H405" stroke="#9AA5AD" strokeOpacity="0.4" />
          <path d="M330 240 H405" stroke="#9AA5AD" strokeOpacity="0.4" />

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
                fill="#181B1D"
                stroke={node.active ? "#B6A58A" : "rgba(232,229,223,0.16)"}
              />
              <text x="421" y={node.y + 19} fill="#E8E5DF" fontSize="11" fontFamily="monospace" letterSpacing="1.4">
                {node.title}
              </text>
              <text x="421" y={node.y + 34} fill={node.active ? "#B6A58A" : "#87939B"} fontSize="9.5" fontFamily="monospace">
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
              <stop offset="0%" stopColor="#B6A58A" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#111315" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#kvGlow)" />

          {/* Input stage blocks */}
          <rect x="64" y="106" width="128" height="58" fill="#181B1D" stroke="rgba(232,229,223,0.18)" />
          <text x="80" y="131" fill="#E8E5DF" fontSize="10.5" fontFamily="monospace" letterSpacing="1">DEGRADED CCTV</text>
          <text x="80" y="148" fill="#87939B" fontSize="9" fontFamily="monospace">Reconstruction Concept</text>

          <rect x="64" y="196" width="128" height="58" fill="#181B1D" stroke="rgba(232,229,223,0.18)" />
          <text x="80" y="221" fill="#E8E5DF" fontSize="10.5" fontFamily="monospace" letterSpacing="1">AGE PROGRESSION</text>
          <text x="80" y="238" fill="#87939B" fontSize="9" fontFamily="monospace">StyleGAN Design</text>

          <path d="M192 135 H246 V180 H290" stroke="#9AA5AD" strokeOpacity="0.45" />
          <path d="M192 225 H246 V180 H290" stroke="#9AA5AD" strokeOpacity="0.45" />

          {/* Embedding space / FAISS vector constellation */}
          <circle cx="436" cy="180" r="108" stroke="#B6A58A" strokeOpacity="0.22" strokeDasharray="3 5" />
          <circle cx="436" cy="180" r="68" stroke="#9AA5AD" strokeOpacity="0.22" />
          <rect x="290" y="154" width="60" height="52" fill="#181B1D" stroke="#B6A58A" />
          <text x="303" y="177" fill="#B6A58A" fontSize="10" fontFamily="monospace">FAISS</text>
          <text x="301" y="192" fill="#87939B" fontSize="8.5" fontFamily="monospace">INDEX</text>

          <line x1="350" y1="180" x2="436" y2="180" stroke="#B6A58A" strokeOpacity="0.55" />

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
              {hit && <line x1="436" y1="180" x2={Number(cx)} y2={Number(cy)} stroke="#B6A58A" strokeWidth="1.2" />}
              <circle
                cx={Number(cx)}
                cy={Number(cy)}
                r={hit ? 5.5 : 3.2}
                fill={hit ? "#B6A58A" : "#9AA5AD"}
                fillOpacity={hit ? 0.95 : 0.55}
              />
            </g>
          ))}
          <text x="394" y="314" fill="#B6A58A" fontSize="9.5" fontFamily="monospace" letterSpacing="1.6">
            DEEP EMBEDDING SEARCH
          </text>
        </svg>
      )}

      {theme === "memora" && (
        <svg viewBox="0 0 640 360" className="relative h-full w-full" fill="none">
          <defs>
            <radialGradient id="mmGlow" cx="35%" cy="50%" r="45%">
              <stop offset="0%" stopColor="#B6A58A" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#111315" stopOpacity="0" />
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
                  fill="#B6A58A"
                  fillOpacity={op * 0.45}
                  stroke="rgba(232,229,223,0.12)"
                  strokeWidth="0.7"
                />
              );
            })
          )}
          <text x="92" y="314" fill="#87939B" fontSize="9.5" fontFamily="monospace" letterSpacing="1.5">
            W(t) FAST-WEIGHT MATRIX
          </text>

          {/* Interference / retrieval curve panel */}
          <rect x="358" y="88" width="212" height="184" fill="#181B1D" stroke="rgba(232,229,223,0.14)" />
          <text x="376" y="114" fill="#E8E5DF" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
            TEST-TIME ADAPTATION
          </text>
          {/* Baseline axes */}
          <path d="M380 236 H548 M380 236 V136" stroke="rgba(232,229,223,0.18)" />
          {/* Clean curve vs interference curve */}
          <path
            d="M380 218 C420 202, 456 156, 546 146"
            stroke="#B6A58A"
            strokeWidth="2"
          />
          <path
            d="M380 218 C420 206, 464 188, 546 214"
            stroke="#9AA5AD"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x="380" y="256" fill="#B6A58A" fontSize="9" fontFamily="monospace">
            BDH / BDH-CQ CONCEPT
          </text>
        </svg>
      )}

      {theme === "lifegraph" && (
        <svg viewBox="0 0 640 360" className="relative h-full w-full" fill="none">
          <defs>
            <radialGradient id="lgGlow" cx="42%" cy="46%" r="48%">
              <stop offset="0%" stopColor="#B6A58A" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#111315" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#lgGlow)" />

          {/* Directed FamilyGraph edges */}
          <line x1="204" y1="120" x2="122" y2="218" stroke="#B6A58A" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="204" y1="120" x2="226" y2="232" stroke="#B6A58A" strokeOpacity="0.45" strokeWidth="1.3" />
          <line x1="204" y1="120" x2="314" y2="196" stroke="#9AA5AD" strokeOpacity="0.5" strokeDasharray="4 4" />
          <line x1="314" y1="196" x2="226" y2="232" stroke="#9AA5AD" strokeOpacity="0.4" />

          {/* Household graph nodes */}
          {[
            { cx: 204, cy: 120, r: 26, label: "PRIMARY", sub: "Earner", active: true },
            { cx: 122, cy: 218, r: 21, label: "DEP A", sub: "Support", active: false },
            { cx: 226, cy: 232, r: 21, label: "DEP B", sub: "Education", active: false },
            { cx: 314, cy: 196, r: 23, label: "CO-EARN", sub: "Shared", active: true },
          ].map((n) => (
            <g key={n.label}>
              <circle
                cx={n.cx}
                cy={n.cy}
                r={n.r}
                fill="#181B1D"
                stroke={n.active ? "#B6A58A" : "rgba(232,229,223,0.22)"}
                strokeWidth={n.active ? 1.6 : 1.1}
              />
              <text x={n.cx} y={n.cy - 1} textAnchor="middle" fill="#E8E5DF" fontSize="8" fontFamily="monospace" letterSpacing="0.8">
                {n.label}
              </text>
              <text x={n.cx} y={n.cy + 10} textAnchor="middle" fill={n.active ? "#B6A58A" : "#87939B"} fontSize="7.5" fontFamily="monospace">
                {n.sub}
              </text>
            </g>
          ))}

          {/* Protection Resilience Score panel */}
          <rect x="392" y="76" width="188" height="206" fill="#181B1D" stroke="rgba(232,229,223,0.14)" />
          <text x="412" y="102" fill="#B6A58A" fontSize="9.5" fontFamily="monospace" letterSpacing="1.6">
            RESILIENCE ENGINE
          </text>
          <text x="412" y="120" fill="#87939B" fontSize="8.5" fontFamily="monospace">
            CoverMap · LifeSim · Gemini
          </text>

          {[
            { label: "COVERAGE", y: 150, w: 112 },
            { label: "DEPENDENCY", y: 184, w: 92 },
            { label: "GOALS", y: 218, w: 126 },
            { label: "RESERVES", y: 252, w: 78 },
          ].map((bar) => (
            <g key={bar.label}>
              <text x="412" y={bar.y - 6} fill="#9AA5AD" fontSize="8" fontFamily="monospace" letterSpacing="1">
                {bar.label}
              </text>
              <rect x="412" y={bar.y} width="146" height="6" fill="#111315" stroke="rgba(232,229,223,0.08)" />
              <rect x="412" y={bar.y} width={bar.w} height="6" fill="#B6A58A" fillOpacity="0.72" />
            </g>
          ))}

          <path d="M337 196 H392" stroke="#B6A58A" strokeOpacity="0.45" strokeDasharray="3 3" />
          <text x="102" y="314" fill="#87939B" fontSize="9.5" fontFamily="monospace" letterSpacing="1.5">
            FAMILYGRAPH DEPENDENCY TOPOLOGY
          </text>
        </svg>
      )}

      {theme === "curveguard" && (
        <svg viewBox="0 0 640 360" className="relative h-full w-full" fill="none">
          <defs>
            <radialGradient id="cgGlow" cx="50%" cy="48%" r="48%">
              <stop offset="0%" stopColor="#B6A58A" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#111315" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#cgGlow)" />

          {/* Blind-curve road geometry */}
          <path d="M74 282 Q122 104 378 96" stroke="#9AA5AD" strokeOpacity="0.32" strokeWidth="54" fill="none" />
          <path d="M74 282 Q122 104 378 96" stroke="#181B1D" strokeWidth="48" fill="none" />
          <path d="M74 282 Q122 104 378 96" stroke="#9AA5AD" strokeOpacity="0.35" strokeDasharray="6 6" strokeWidth="1.2" fill="none" />

          {/* Occluded blind region polygon */}
          <polygon points="154,182 268,144 294,232 184,254" fill="#B6A58A" fillOpacity="0.06" stroke="#B6A58A" strokeOpacity="0.3" strokeDasharray="4 4" />
          <text x="196" y="210" fill="#9AA5AD" fontSize="8.5" fontFamily="monospace" letterSpacing="1">
            BLIND ZONE
          </text>

          {/* Shared conflict zone & predicted Kalman paths */}
          <circle cx="242" cy="116" r="24" fill="#B6A58A" fillOpacity="0.14" stroke="#B6A58A" strokeWidth="1.5" />
          <text x="242" y="79" textAnchor="middle" fill="#B6A58A" fontSize="9" fontFamily="monospace" letterSpacing="1.3">
            CONFLICT ZONE
          </text>

          {/* Vehicle A trajectory */}
          <circle cx="116" cy="214" r="7" fill="#B6A58A" />
          <path d="M116 214 Q158 140 232 118" stroke="#B6A58A" strokeWidth="2" strokeDasharray="5 3" />

          {/* Vehicle B trajectory */}
          <circle cx="338" cy="100" r="6" fill="#E8E5DF" />
          <path d="M338 100 L262 112" stroke="#E8E5DF" strokeWidth="1.6" strokeDasharray="4 3" />

          {/* Telemetry modules right panel */}
          {[
            { y: 92, title: "ROAD STUDIO", sub: "Homography / BEV" },
            { y: 152, title: "KALMAN FORECAST", sub: "5–10s Horizon" },
            { y: 212, title: "WHAT-IF SIM", sub: "Braking & Risk" },
          ].map((m, idx) => (
            <g key={m.title}>
              <rect x="424" y={m.y} width="160" height="44" fill="#181B1D" stroke={idx === 1 ? "#B6A58A" : "rgba(232,229,223,0.16)"} />
              <text x="440" y={m.y + 19} fill="#E8E5DF" fontSize="10.5" fontFamily="monospace" letterSpacing="1.2">
                {m.title}
              </text>
              <text x="440" y={m.y + 34} fill={idx === 1 ? "#B6A58A" : "#87939B"} fontSize="9" fontFamily="monospace">
                {m.sub}
              </text>
            </g>
          ))}

          <path d="M378 114 H424" stroke="#B6A58A" strokeOpacity="0.4" strokeDasharray="3 3" />
          <text x="74" y="318" fill="#87939B" fontSize="9.5" fontFamily="monospace" letterSpacing="1.4">
            PREDICTIVE TRAJECTORY &amp; OCCLUSION MAP
          </text>
        </svg>
      )}
    </div>
  );
}
