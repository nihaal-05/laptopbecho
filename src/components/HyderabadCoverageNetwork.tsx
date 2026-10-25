"use client";

import React, { useState } from "react";

export interface AreaNode {
  id: string;
  name: string;
  nodeX: number;
  nodeY: number;
  badgeX: number;
  badgeY: number;
  controlPointX: number;
  controlPointY: number;
}

export const HYDERABAD_AREAS: AreaNode[] = [
  {
    id: "kukatpally",
    name: "Kukatpally",
    nodeX: 255,
    nodeY: 105,
    badgeX: 241,
    badgeY: 91,
    controlPointX: 275,
    controlPointY: 175,
  },
  {
    id: "secunderabad",
    name: "Secunderabad",
    nodeX: 450,
    nodeY: 155,
    badgeX: 436,
    badgeY: 141,
    controlPointX: 385,
    controlPointY: 185,
  },
  {
    id: "ameerpet",
    name: "Ameerpet",
    nodeX: 355,
    nodeY: 185,
    badgeX: 341,
    badgeY: 171,
    controlPointX: 330,
    controlPointY: 220,
  },
  {
    id: "hitec-city",
    name: "HITEC City",
    nodeX: 145,
    nodeY: 220,
    badgeX: 131,
    badgeY: 206,
    controlPointX: 210,
    controlPointY: 235,
  },
  {
    id: "gachibowli",
    name: "Gachibowli",
    nodeX: 70,
    nodeY: 275,
    badgeX: 56,
    badgeY: 261,
    controlPointX: 170,
    controlPointY: 272,
  },
  {
    id: "madhapur",
    name: "Madhapur",
    nodeX: 165,
    nodeY: 355,
    badgeX: 151,
    badgeY: 341,
    controlPointX: 210,
    controlPointY: 315,
  },
  {
    id: "kondapur",
    name: "Kondapur",
    nodeX: 250,
    nodeY: 425,
    badgeX: 236,
    badgeY: 411,
    controlPointX: 270,
    controlPointY: 355,
  },
  {
    id: "banjara-hills",
    name: "Banjara Hills",
    nodeX: 455,
    nodeY: 370,
    badgeX: 441,
    badgeY: 356,
    controlPointX: 395,
    controlPointY: 330,
  },
];

// Pill widths tailored to label typography length
const BADGE_WIDTHS: Record<string, number> = {
  kukatpally: 104,
  secunderabad: 118,
  ameerpet: 92,
  "hitec-city": 102,
  gachibowli: 102,
  madhapur: 96,
  kondapur: 94,
  "banjara-hills": 114,
};

// Subtle background digital space particles around orbital matrix
const STARFIELD_PARTICLES = [
  { x: 75, y: 110, r: 1.6, dur: "6.2s", delay: "0.2s", color: "#A0CBEB" },
  { x: 190, y: 65, r: 1.8, dur: "7.0s", delay: "1.5s", color: "#42A0E7" },
  { x: 420, y: 80, r: 2.0, dur: "8.2s", delay: "0.8s", color: "#A0CBEB" },
  { x: 520, y: 130, r: 1.5, dur: "6.5s", delay: "2.1s", color: "#82BCED" },
  { x: 535, y: 240, r: 1.8, dur: "7.5s", delay: "1.2s", color: "#42A0E7" },
  { x: 525, y: 440, r: 1.6, dur: "8.8s", delay: "2.8s", color: "#A0CBEB" },
  { x: 405, y: 475, r: 1.9, dur: "6.8s", delay: "0.5s", color: "#42A0E7" },
  { x: 155, y: 460, r: 1.5, dur: "7.8s", delay: "3.2s", color: "#82BCED" },
  { x: 60, y: 390, r: 1.7, dur: "8.5s", delay: "1.8s", color: "#A0CBEB" },
  { x: 45, y: 190, r: 1.4, dur: "6.0s", delay: "2.4s", color: "#42A0E7" },
  { x: 300, y: 45, r: 2.0, dur: "9.0s", delay: "1.0s", color: "#82BCED" },
  { x: 300, y: 485, r: 1.7, dur: "7.2s", delay: "2.0s", color: "#A0CBEB" },
  { x: 170, y: 145, r: 1.5, dur: "6.6s", delay: "0.7s", color: "#42A0E7" },
  { x: 460, y: 275, r: 1.8, dur: "8.0s", delay: "2.6s", color: "#A0CBEB" },
  { x: 105, y: 320, r: 1.4, dur: "7.4s", delay: "1.4s", color: "#82BCED" },
  { x: 385, y: 430, r: 1.6, dur: "8.4s", delay: "3.0s", color: "#42A0E7" },
];

interface HyderabadCoverageNetworkProps {
  className?: string;
  areas?: AreaNode[];
}

export function HyderabadCoverageNetwork({
  className = "",
  areas = HYDERABAD_AREAS,
}: HyderabadCoverageNetworkProps) {
  const [activeArea, setActiveArea] = useState<string | null>(null);

  // Center hub coordinates (balanced in 600x520 canvas)
  const cx = 300;
  const cy = 260;

  const activeNode = areas.find((a) => a.id === activeArea);

  const handleSelectArea = (id: string) => {
    setActiveArea((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`relative w-full flex flex-col items-center select-none ${className}`}>
      {/* Network Header */}
      <div className="w-full text-center mb-2 sm:mb-3">
        <span className="text-[14px] sm:text-[15px] font-medium text-[#A0CBEB]/90 tracking-wide">
          Serving key Hyderabad areas
        </span>
      </div>

      {/* Embedded High-Performance Motion & Zero-Gravity Styling */}
      <style>{`
        /* Gentle container breathing float */
        @keyframes hyderabadNetworkFloat {
          0% {
            transform: translateY(-2.5px);
          }
          100% {
            transform: translateY(2.5px);
          }
        }
        .hyderabad-network-container {
          animation: hyderabadNetworkFloat 11s ease-in-out infinite alternate;
          will-change: transform;
        }

        /* Continuous Slow Orbital Rings Rotation */
        @keyframes orbitClockwise {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes orbitCounterClockwise {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }
        .hyderabad-orbit-outer {
          transform-origin: ${cx}px ${cy}px;
          animation: orbitClockwise 100s linear infinite;
        }
        .hyderabad-orbit-middle {
          transform-origin: ${cx}px ${cy}px;
          animation: orbitCounterClockwise 130s linear infinite;
        }
        .hyderabad-orbit-inner {
          transform-origin: ${cx}px ${cy}px;
          animation: orbitClockwise 80s linear infinite;
        }

        /* Central Hub Breathing Pulse Ring (4s) */
        @keyframes hubPulseExpand {
          0% {
            transform: scale(0.95);
            opacity: 0.55;
          }
          65% {
            opacity: 0.18;
          }
          100% {
            transform: scale(1.42);
            opacity: 0;
          }
        }
        .hyderabad-hub-pulse-ring {
          transform-origin: ${cx}px ${cy}px;
          animation: hubPulseExpand 4s cubic-bezier(0.2, 0.6, 0.4, 1) infinite;
        }

        /* Central Hub Soft Cyan Pulse Inner Ring (5s) */
        @keyframes hubSoftPulse {
          0%, 100% {
            opacity: 0.65;
            stroke: #42A0E7;
            stroke-width: 1.6;
          }
          50% {
            opacity: 0.98;
            stroke: #A0CBEB;
            stroke-width: 2.2;
          }
        }
        .hyderabad-hub-breathing-ring {
          animation: hubSoftPulse 5s ease-in-out infinite;
        }

        /* Independent Zero-Gravity Floating for the 8 Location Nodes (6–11s) */
        @keyframes floatKukatpally {
          0% { transform: translate(1.2px, -3.2px); }
          100% { transform: translate(-1.4px, 2.6px); }
        }
        @keyframes floatSecunderabad {
          0% { transform: translate(1.6px, -2.8px); }
          100% { transform: translate(-1.5px, 2.4px); }
        }
        @keyframes floatAmeerpet {
          0% { transform: translate(-1.5px, -2.4px); }
          100% { transform: translate(1.3px, 2.8px); }
        }
        @keyframes floatHitecCity {
          0% { transform: translate(-1.8px, 2.8px); }
          100% { transform: translate(1.5px, -2.6px); }
        }
        @keyframes floatGachibowli {
          0% { transform: translate(-1.5px, -3.0px); }
          100% { transform: translate(1.7px, 2.5px); }
        }
        @keyframes floatMadhapur {
          0% { transform: translate(1.5px, 2.6px); }
          100% { transform: translate(-1.4px, -2.8px); }
        }
        @keyframes floatKondapur {
          0% { transform: translate(-1.2px, 3.2px); }
          100% { transform: translate(1.6px, -2.2px); }
        }
        @keyframes floatBanjaraHills {
          0% { transform: translate(1.7px, -2.8px); }
          100% { transform: translate(-1.5px, 2.5px); }
        }

        .hyderabad-node-kukatpally {
          animation: floatKukatpally 8.2s ease-in-out infinite alternate;
        }
        .hyderabad-node-secunderabad {
          animation: floatSecunderabad 9.6s ease-in-out infinite alternate;
        }
        .hyderabad-node-ameerpet {
          animation: floatAmeerpet 7.5s ease-in-out infinite alternate;
        }
        .hyderabad-node-hitec-city {
          animation: floatHitecCity 8.0s ease-in-out infinite alternate;
        }
        .hyderabad-node-gachibowli {
          animation: floatGachibowli 10.2s ease-in-out infinite alternate;
        }
        .hyderabad-node-madhapur {
          animation: floatMadhapur 8.6s ease-in-out infinite alternate;
        }
        .hyderabad-node-kondapur {
          animation: floatKondapur 7.8s ease-in-out infinite alternate;
        }
        .hyderabad-node-banjara-hills {
          animation: floatBanjaraHills 10.5s ease-in-out infinite alternate;
        }

        /* Starfield Particle Breathing & Micro-Drift */
        @keyframes particleBreathe {
          0%, 100% {
            opacity: 0.16;
            transform: translateY(0px);
          }
          50% {
            opacity: 0.55;
            transform: translateY(-1.5px);
          }
        }
        .hyderabad-particle {
          animation-name: particleBreathe;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
          animation-direction: alternate;
        }

        /* Subtle Connection Line Energy Pulse */
        @keyframes connLinePulse {
          0%, 100% {
            opacity: 0.45;
          }
          50% {
            opacity: 0.72;
          }
        }
        .hyderabad-conn-line {
          animation: connLinePulse 6s ease-in-out infinite alternate;
        }

        /* Accessibility: Strict prefers-reduced-motion support */
        @media (prefers-reduced-motion: reduce) {
          .hyderabad-network-container,
          .hyderabad-orbit-outer,
          .hyderabad-orbit-middle,
          .hyderabad-orbit-inner,
          .hyderabad-hub-pulse-ring,
          .hyderabad-hub-breathing-ring,
          .hyderabad-node-kukatpally,
          .hyderabad-node-secunderabad,
          .hyderabad-node-ameerpet,
          .hyderabad-node-hitec-city,
          .hyderabad-node-gachibowli,
          .hyderabad-node-madhapur,
          .hyderabad-node-kondapur,
          .hyderabad-node-banjara-hills,
          .hyderabad-particle,
          .hyderabad-conn-line {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Upgraded Viewport (10-15% visually larger, generous margins to prevent clipping) */}
      <div className="relative w-full aspect-[600/520] max-w-[620px] lg:max-w-[640px] hyderabad-network-container">
        <svg
          viewBox="0 0 600 520"
          className="w-full h-full overflow-visible"
          aria-label="Interactive map representation of Hyderabad service coverage areas"
          role="img"
        >
          <defs>
            {/* Radial glow for central hub */}
            <radialGradient id="centerHubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#42A0E7" stopOpacity={activeArea ? "0.5" : "0.32"} />
              <stop offset="55%" stopColor="#42A0E7" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#172337" stopOpacity="0" />
            </radialGradient>

            {/* Glowing filter for active node highlights */}
            <filter id="activeNodeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Particle glow filter */}
            <filter id="particleGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ============================================================== */}
          {/* BACKGROUND CONSTELLATION & DECORATIVE MATRIX                   */}
          {/* ============================================================== */}

          {/* Vertical Dotted Matrix Tracks */}
          {[85, 160, 240, 360, 440, 515].map((x) => (
            <line
              key={`grid-line-${x}`}
              x1={x}
              y1="35"
              x2={x}
              y2="485"
              stroke="#42A0E7"
              strokeWidth="1"
              strokeDasharray="2 8"
              opacity="0.1"
              aria-hidden="true"
            />
          ))}

          {/* Rotating Decorative Concentric Orbital Rings */}
          {/* Inner orbit: 80s clockwise */}
          <circle
            cx={cx}
            cy={cy}
            r="115"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="2 6"
            opacity="0.24"
            className="hyderabad-orbit-inner"
            aria-hidden="true"
          />

          {/* Middle orbit: 130s counter-clockwise */}
          <circle
            cx={cx}
            cy={cy}
            r="180"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="4 10"
            opacity="0.2"
            className="hyderabad-orbit-middle"
            aria-hidden="true"
          />

          {/* Outer orbit: 100s clockwise */}
          <circle
            cx={cx}
            cy={cy}
            r="245"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="3 8"
            opacity="0.16"
            className="hyderabad-orbit-outer"
            aria-hidden="true"
          />

          {/* Intersecting Elliptical Orbital Arcs */}
          <ellipse
            cx={cx}
            cy={cy}
            rx="230"
            ry="155"
            transform={`rotate(-20 ${cx} ${cy})`}
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="6 12"
            opacity="0.16"
            aria-hidden="true"
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx="215"
            ry="165"
            transform={`rotate(35 ${cx} ${cy})`}
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="5 10"
            opacity="0.14"
            aria-hidden="true"
          />

          {/* Subtle Floating Digital Space Particles (Section 9) */}
          {STARFIELD_PARTICLES.map((pt, i) => (
            <circle
              key={`particle-${i}`}
              cx={pt.x}
              cy={pt.y}
              r={pt.r}
              fill={pt.color}
              className="hyderabad-particle"
              style={{
                animationDuration: pt.dur,
                animationDelay: pt.delay,
              }}
              aria-hidden="true"
            />
          ))}

          {/* ============================================================== */}
          {/* 8 LOCATION NODES WITH SYNCHRONIZED CONNECTING LINES             */}
          {/* Lines stay physically attached inside unified coordinate group */}
          {/* ============================================================== */}
          {areas.map((area) => {
            const isActive = activeArea === area.id;
            const isDimmed = activeArea !== null && !isActive;
            const badgeWidth = BADGE_WIDTHS[area.id] || 100;
            const pathData = `M ${cx} ${cy} Q ${area.controlPointX} ${area.controlPointY} ${area.nodeX} ${area.nodeY}`;

            // Periodic traveling light dots: naturally sequenced (1 active at a time)
            // HITEC City: 0s-3.2s, Secunderabad: 3.2s-6.2s, Kondapur: 6.2s-9.0s
            const hasPeriodicPulse =
              area.id === "hitec-city" || area.id === "secunderabad" || area.id === "kondapur";
            let pulseDuration = "3.2s";
            let pulseDelay = "0s";
            if (area.id === "secunderabad") {
              pulseDuration = "3.0s";
              pulseDelay = "3.2s";
            } else if (area.id === "kondapur") {
              pulseDuration = "2.8s";
              pulseDelay = "6.2s";
            }

            return (
              <g
                key={`node-group-${area.id}`}
                className={`hyderabad-node-${area.id} cursor-pointer group focus:outline-none`}
                onMouseEnter={() => setActiveArea(area.id)}
                onMouseLeave={() => setActiveArea(null)}
                onClick={() => handleSelectArea(area.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectArea(area.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                aria-label={`Coverage in ${area.name}`}
              >
                {/* Connecting Curved Path (Physically locked to node in same SVG group) */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={isActive ? "#A0CBEB" : "#42A0E7"}
                  strokeWidth={isActive ? "2.4" : "1.25"}
                  opacity={isActive ? "1" : isDimmed ? "0.26" : "0.55"}
                  className={`transition-all duration-300 ${!isActive && !isDimmed ? "hyderabad-conn-line" : ""}`}
                />

                {/* Idle Traveling Light Dot (Sequenced naturally across network) */}
                {hasPeriodicPulse && !activeArea && (
                  <circle r="2.4" fill="#FFFFFF" opacity="0" filter="url(#particleGlow)">
                    <animateMotion
                      path={pathData}
                      dur={pulseDuration}
                      repeatCount="indefinite"
                      begin={pulseDelay}
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.9; 0.9; 0"
                      keyTimes="0; 0.15; 0.85; 1"
                      dur={pulseDuration}
                      repeatCount="indefinite"
                      begin={pulseDelay}
                    />
                  </circle>
                )}

                {/* Active Interactive Traveling Light Dot (Triggers immediately on hover/tap) */}
                {isActive && (
                  <circle r="2.8" fill="#E3EDF7" filter="url(#activeNodeGlow)">
                    <animateMotion
                      path={pathData}
                      dur="2.2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 1; 1; 0.2; 0"
                      keyTimes="0; 0.15; 0.8; 0.95; 1"
                      dur="2.2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}

                {/* Pill Background Badge Container */}
                <rect
                  x={area.nodeX - 14}
                  y={area.nodeY - 14}
                  width={badgeWidth}
                  height="28"
                  rx="14"
                  fill={isActive ? "#1A3052" : "#132034"}
                  fillOpacity={isActive ? "0.98" : "0.92"}
                  stroke={isActive ? "#A0CBEB" : "#2E4A70"}
                  strokeWidth={isActive ? "1.8" : "1"}
                  filter={isActive ? "url(#activeNodeGlow)" : undefined}
                  className="transition-all duration-200"
                  style={{
                    transform: isActive ? "translateY(-1.5px)" : "translateY(0px)",
                    transition: "transform 200ms ease-out, fill 200ms, stroke 200ms",
                  }}
                />

                {/* Badge Label Typography */}
                <text
                  x={area.nodeX + 16}
                  y={area.nodeY}
                  fill="#FFFFFF"
                  fontSize="12.5"
                  fontWeight="600"
                  letterSpacing="0.02em"
                  dominantBaseline="central"
                  className="select-none pointer-events-none font-sans"
                  style={{
                    transform: isActive ? "translateY(-1.5px)" : "translateY(0px)",
                    transition: "transform 200ms ease-out",
                  }}
                >
                  {area.name}
                </text>

                {/* Node Target Outer Glow Ring */}
                <circle
                  cx={area.nodeX}
                  cy={area.nodeY}
                  r={isActive ? "12" : "8"}
                  fill="#42A0E7"
                  fillOpacity={isActive ? "0.45" : "0.22"}
                  className="transition-all duration-200"
                />

                {/* Node Solid Center Dot */}
                <circle
                  cx={area.nodeX}
                  cy={area.nodeY}
                  r="4"
                  fill="#FFFFFF"
                  stroke={isActive ? "#82BCED" : "#42A0E7"}
                  strokeWidth="2"
                  filter={isActive ? "url(#activeNodeGlow)" : undefined}
                />
              </g>
            );
          })}

          {/* ============================================================== */}
          {/* CENTRAL HUB: Active Core (Pulsing Rings, Stationary Laptop)    */}
          {/* Rendered on top of lines so line origins emerge cleanly        */}
          {/* ============================================================== */}
          <g className="hyderabad-central-hub" pointerEvents="none">
            {/* Radial Ambient Center Glow */}
            <circle
              cx={cx}
              cy={cy}
              r="85"
              fill="url(#centerHubGlow)"
              className="transition-opacity duration-300"
            />

            {/* Breathing Ring (4s expand and fade) */}
            <circle
              cx={cx}
              cy={cy}
              r="48"
              fill="none"
              stroke={activeArea ? "#82BCED" : "#42A0E7"}
              strokeWidth="1.5"
              className="hyderabad-hub-pulse-ring"
            />

            {/* Outer Concentric Hub Ring */}
            <circle
              cx={cx}
              cy={cy}
              r="52"
              fill="none"
              stroke={activeArea ? "#A0CBEB" : "#42A0E7"}
              strokeWidth="1.2"
              opacity={activeArea ? "0.6" : "0.35"}
              className="transition-all duration-300"
            />

            {/* Soft Cyan Pulse Inner Ring (5s) */}
            <circle
              cx={cx}
              cy={cy}
              r="43"
              fill="none"
              stroke="#A0CBEB"
              strokeWidth="1.8"
              className="hyderabad-hub-breathing-ring"
            />

            {/* Center Hub Core Disc (Solid & sharp, conceals path emergence) */}
            <circle
              cx={cx}
              cy={cy}
              r="34"
              fill="#132034"
              stroke={activeArea ? "#82BCED" : "#42A0E7"}
              strokeWidth="2.2"
              className="transition-colors duration-300"
            />

            {/* Stationary Laptop Device Icon (Never rotates or bounces) */}
            <g transform={`translate(${cx - 13}, ${cy - 12})`} className="text-white">
              <rect
                width="20"
                height="13"
                x="3"
                y="3.5"
                rx="1.5"
                fill="none"
                stroke={activeArea ? "#82BCED" : "#FFFFFF"}
                strokeWidth="1.8"
                className="transition-colors duration-300"
              />
              <line
                x1="1"
                x2="25"
                y1="19.5"
                y2="19.5"
                stroke={activeArea ? "#82BCED" : "#FFFFFF"}
                strokeWidth="2"
                strokeLinecap="round"
                className="transition-colors duration-300"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Interactive Contextual Status Detail (Section 8) */}
      <div
        className="mt-2.5 sm:mt-3 flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-[#132034]/70 border border-[#233A58]/70 backdrop-blur-sm transition-all duration-300"
        aria-live="polite"
      >
        <span className="relative flex h-2 w-2">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
              activeNode ? "bg-[#42A0E7]" : "bg-[#82BCED]"
            }`}
          />
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${
              activeNode ? "bg-[#42A0E7]" : "bg-[#82BCED]"
            }`}
          />
        </span>
        <span className="text-[13px] sm:text-[13.5px] font-medium text-[#A0CBEB] tracking-wide">
          {activeNode
            ? `Enquiries from ${activeNode.name}`
            : "Active Hyderabad Service Network"}
        </span>
      </div>
    </div>
  );
}

export default HyderabadCoverageNetwork;
