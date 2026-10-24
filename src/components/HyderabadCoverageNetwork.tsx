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
    nodeX: 236,
    nodeY: 114,
    badgeX: 220,
    badgeY: 98,
    controlPointX: 255,
    controlPointY: 160,
  },
  {
    id: "secunderabad",
    name: "Secunderabad",
    nodeX: 432,
    nodeY: 154,
    badgeX: 416,
    badgeY: 138,
    controlPointX: 370,
    controlPointY: 180,
  },
  {
    id: "ameerpet",
    name: "Ameerpet",
    nodeX: 326,
    nodeY: 180,
    badgeX: 310,
    badgeY: 164,
    controlPointX: 300,
    controlPointY: 215,
  },
  {
    id: "hitec-city",
    name: "HITEC City",
    nodeX: 142,
    nodeY: 224,
    badgeX: 126,
    badgeY: 208,
    controlPointX: 185,
    controlPointY: 235,
  },
  {
    id: "gachibowli",
    name: "Gachibowli",
    nodeX: 72,
    nodeY: 270,
    badgeX: 56,
    badgeY: 254,
    controlPointX: 145,
    controlPointY: 268,
  },
  {
    id: "madhapur",
    name: "Madhapur",
    nodeX: 150,
    nodeY: 340,
    badgeX: 134,
    badgeY: 324,
    controlPointX: 185,
    controlPointY: 305,
  },
  {
    id: "kondapur",
    name: "Kondapur",
    nodeX: 228,
    nodeY: 404,
    badgeX: 212,
    badgeY: 388,
    controlPointX: 242,
    controlPointY: 340,
  },
  {
    id: "banjara-hills",
    name: "Banjara Hills",
    nodeX: 436,
    nodeY: 350,
    badgeX: 420,
    badgeY: 334,
    controlPointX: 380,
    controlPointY: 320,
  },
];

// Pill widths tailored to label typography length
const BADGE_WIDTHS: Record<string, number> = {
  kukatpally: 100,
  secunderabad: 114,
  ameerpet: 88,
  "hitec-city": 98,
  gachibowli: 98,
  madhapur: 90,
  kondapur: 88,
  "banjara-hills": 110,
};

// Subtle background starfield particle points
const STARFIELD_PARTICLES = [
  { x: 95, y: 130, r: 1.8, dur: "5.5s", delay: "0.2s", opacity: 0.35, color: "#A0CBEB" },
  { x: 190, y: 80, r: 1.5, dur: "6.8s", delay: "1.5s", opacity: 0.45, color: "#42A0E7" },
  { x: 380, y: 90, r: 2.0, dur: "7.2s", delay: "0.8s", opacity: 0.3, color: "#A0CBEB" },
  { x: 470, y: 220, r: 1.6, dur: "5.8s", delay: "2.1s", opacity: 0.4, color: "#42A0E7" },
  { x: 110, y: 410, r: 1.9, dur: "8.0s", delay: "1.2s", opacity: 0.35, color: "#A0CBEB" },
  { x: 360, y: 430, r: 1.5, dur: "6.4s", delay: "2.8s", opacity: 0.4, color: "#42A0E7" },
  { x: 480, y: 400, r: 1.8, dur: "7.6s", delay: "0.5s", opacity: 0.3, color: "#A0CBEB" },
  { x: 60, y: 190, r: 1.4, dur: "6.0s", delay: "3.2s", opacity: 0.25, color: "#A0CBEB" },
  { x: 165, y: 160, r: 1.6, dur: "7.0s", delay: "1.9s", opacity: 0.35, color: "#42A0E7" },
  { x: 490, y: 110, r: 1.5, dur: "8.5s", delay: "0.9s", opacity: 0.3, color: "#A0CBEB" },
  { x: 410, y: 260, r: 1.8, dur: "5.9s", delay: "2.4s", opacity: 0.35, color: "#42A0E7" },
  { x: 80, y: 350, r: 1.5, dur: "6.7s", delay: "1.1s", opacity: 0.25, color: "#A0CBEB" },
  { x: 290, y: 55, r: 1.7, dur: "7.8s", delay: "3.0s", opacity: 0.35, color: "#42A0E7" },
  { x: 275, y: 445, r: 1.6, dur: "6.2s", delay: "1.7s", opacity: 0.3, color: "#A0CBEB" },
  { x: 440, y: 450, r: 1.4, dur: "8.2s", delay: "0.4s", opacity: 0.25, color: "#42A0E7" },
  { x: 30, y: 280, r: 1.5, dur: "7.4s", delay: "2.6s", opacity: 0.25, color: "#A0CBEB" },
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

  // Center hub coordinates
  const cx = 270;
  const cy = 265;

  return (
    <div className={`relative w-full flex flex-col items-center select-none ${className}`}>
      {/* Network Header */}
      <div className="w-full text-center lg:text-center mb-2 sm:mb-3">
        <span className="text-[14.5px] sm:text-[15.5px] font-medium text-[#A0CBEB]/90 tracking-wide">
          Serving key Hyderabad areas
        </span>
      </div>

      {/* Embedded High-Performance Motion Styles */}
      <style>{`
        /* Whole-network gentle zero-gravity drift (Section 8) */
        @keyframes hyderabadNetworkFloat {
          0% {
            transform: translateY(-3px);
          }
          100% {
            transform: translateY(3px);
          }
        }
        .hyderabad-network-container {
          animation: hyderabadNetworkFloat 11s ease-in-out infinite alternate;
          will-change: transform;
        }

        /* Slow orbital rings rotation (Section 4) */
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
          animation: orbitClockwise 90s linear infinite;
        }
        .hyderabad-orbit-middle {
          transform-origin: ${cx}px ${cy}px;
          animation: orbitCounterClockwise 120s linear infinite;
        }
        .hyderabad-orbit-inner {
          transform-origin: ${cx}px ${cy}px;
          animation: orbitClockwise 75s linear infinite;
        }

        /* Central hub soft pulse and breathing glow (Section 5) */
        @keyframes hubPulseScale {
          0% {
            transform: scale(0.9);
            opacity: 0.45;
          }
          70% {
            opacity: 0.12;
          }
          100% {
            transform: scale(1.48);
            opacity: 0;
          }
        }
        .hyderabad-hub-pulse-ring {
          transform-origin: ${cx}px ${cy}px;
          animation: hubPulseScale 4.5s cubic-bezier(0.2, 0.6, 0.4, 1) infinite;
        }
        @keyframes hubBreathe {
          0%, 100% {
            opacity: 0.7;
            stroke: #A0CBEB;
            stroke-width: 1.6;
          }
          50% {
            opacity: 0.98;
            stroke: #42A0E7;
            stroke-width: 2.2;
          }
        }
        .hyderabad-hub-breathing-ring {
          animation: hubBreathe 4s ease-in-out infinite;
        }

        /* Continuous floating location nodes (Section 3) */
        @keyframes floatKukatpally {
          0% { transform: translate(1px, -3.2px); }
          100% { transform: translate(-1.5px, 2.8px); }
        }
        @keyframes floatSecunderabad {
          0% { transform: translate(1.8px, -2.8px); }
          100% { transform: translate(-1.2px, 2.6px); }
        }
        @keyframes floatAmeerpet {
          0% { transform: translate(-1.4px, -2.4px); }
          100% { transform: translate(1.2px, 2.8px); }
        }
        @keyframes floatHitecCity {
          0% { transform: translate(-1.8px, 2.6px); }
          100% { transform: translate(1.4px, -2.8px); }
        }
        @keyframes floatGachibowli {
          0% { transform: translate(-1.6px, -3px); }
          100% { transform: translate(1.8px, 2.5px); }
        }
        @keyframes floatMadhapur {
          0% { transform: translate(1.4px, 2.8px); }
          100% { transform: translate(-1.5px, -2.6px); }
        }
        @keyframes floatKondapur {
          0% { transform: translate(-1px, 3.2px); }
          100% { transform: translate(1.8px, -2.4px); }
        }
        @keyframes floatBanjaraHills {
          0% { transform: translate(1.8px, -3px); }
          100% { transform: translate(-1.4px, 2.6px); }
        }

        .hyderabad-node-kukatpally {
          animation: floatKukatpally 7s ease-in-out infinite alternate;
        }
        .hyderabad-node-ameerpet {
          animation: floatAmeerpet 8s ease-in-out infinite alternate;
        }
        .hyderabad-node-secunderabad {
          animation: floatSecunderabad 9s ease-in-out infinite alternate;
        }
        .hyderabad-node-hitec-city {
          animation: floatHitecCity 7.5s ease-in-out infinite alternate;
        }
        .hyderabad-node-gachibowli {
          animation: floatGachibowli 8.5s ease-in-out infinite alternate;
        }
        .hyderabad-node-madhapur {
          animation: floatMadhapur 9.5s ease-in-out infinite alternate;
        }
        .hyderabad-node-kondapur {
          animation: floatKondapur 7.8s ease-in-out infinite alternate;
        }
        .hyderabad-node-banjara-hills {
          animation: floatBanjaraHills 8.8s ease-in-out infinite alternate;
        }

        /* Background starfield particle twinkle (Section 7) */
        @keyframes starfieldTwinkle {
          0%, 100% {
            opacity: 0.18;
            transform: translateY(0px);
          }
          50% {
            opacity: 0.58;
            transform: translateY(-1.5px);
          }
        }
        .hyderabad-particle {
          animation-name: starfieldTwinkle;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
          animation-direction: alternate;
        }

        /* Subtle connectivity line energy pulse (Section 6) */
        @keyframes connLineEnergy {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.75;
          }
        }
        .hyderabad-conn-line {
          animation: connLineEnergy 5s ease-in-out infinite alternate;
        }

        /* Reduced motion accessibility (Section 12) */
        @media (prefers-reduced-motion: reduce) {
          .hyderabad-network-container,
          .hyderabad-orbit-outer,
          .hyderabad-orbit-middle,
          .hyderabad-orbit-inner,
          .hyderabad-hub-pulse-ring,
          .hyderabad-hub-breathing-ring,
          .hyderabad-node-kukatpally,
          .hyderabad-node-ameerpet,
          .hyderabad-node-secunderabad,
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

      {/* Interactive Floating SVG Diagram Viewport */}
      <div className="relative w-full aspect-[540/490] max-w-[560px] hyderabad-network-container">
        <svg
          viewBox="0 0 540 490"
          className="w-full h-full overflow-visible"
          aria-label="Interactive map representation of Hyderabad service coverage areas"
          role="img"
        >
          <defs>
            {/* Subtle radial glow for the center hub */}
            <radialGradient id="centerHubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#42A0E7" stopOpacity="0.38" />
              <stop offset="60%" stopColor="#42A0E7" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#172337" stopOpacity="0" />
            </radialGradient>

            {/* Glowing filter for nodes */}
            <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ============================================================== */}
          {/* BACKGROUND CONSTELLATION & ORBITAL MATRIX                      */}
          {/* ============================================================== */}

          {/* Vertical Dotted Matrix Tracks */}
          {[80, 150, 220, 320, 390, 460].map((x) => (
            <line
              key={`grid-line-${x}`}
              x1={x}
              y1="40"
              x2={x}
              y2="460"
              stroke="#42A0E7"
              strokeWidth="1"
              strokeDasharray="2 8"
              opacity="0.12"
            />
          ))}

          {/* Background Concentric Orbital Rings (Slowly Rotating) */}
          {/* Inner orbit: 75s clockwise */}
          <circle
            cx={cx}
            cy={cy}
            r="110"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="3 6"
            opacity="0.22"
            className="hyderabad-orbit-inner"
          />

          {/* Middle orbit: 120s counter-clockwise */}
          <circle
            cx={cx}
            cy={cy}
            r="165"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.18"
            className="hyderabad-orbit-middle"
          />

          {/* Outer orbit: 90s clockwise */}
          <circle
            cx={cx}
            cy={cy}
            r="225"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="2 7"
            opacity="0.14"
            className="hyderabad-orbit-outer"
          />

          {/* Intersecting Elliptical Orbital Arcs */}
          <ellipse
            cx={cx}
            cy={cy}
            rx="210"
            ry="140"
            transform={`rotate(-20 ${cx} ${cy})`}
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            opacity="0.18"
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx="195"
            ry="150"
            transform={`rotate(35 ${cx} ${cy})`}
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            opacity="0.15"
          />

          {/* Minimal Floating Starfield Particles (Section 7) */}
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
            />
          ))}

          {/* ============================================================== */}
          {/* 8 LOCATION NODES: Shared Groups (Line + Pill + Dot + Text)     */}
          {/* ============================================================== */}
          {areas.map((area) => {
            const isActive = activeArea === area.id;
            const badgeWidth = BADGE_WIDTHS[area.id] || 96;

            // Selected traveling energy dots on 2 paths (HITEC City & Secunderabad)
            const hasTravelingDot = area.id === "hitec-city" || area.id === "secunderabad";
            const travelDuration = area.id === "hitec-city" ? "6.8s" : "7.6s";
            const travelDelay = area.id === "hitec-city" ? "0s" : "3.5s";

            return (
              <g
                key={`node-group-${area.id}`}
                className={`hyderabad-node-${area.id} cursor-pointer group focus:outline-none`}
                onMouseEnter={() => setActiveArea(area.id)}
                onMouseLeave={() => setActiveArea(null)}
                tabIndex={0}
                role="button"
                aria-label={`Coverage in ${area.name}`}
                onFocus={() => setActiveArea(area.id)}
                onBlur={() => setActiveArea(null)}
              >
                {/* Connecting Curved Path (Remains perfectly attached) */}
                <path
                  d={`M ${cx} ${cy} Q ${area.controlPointX} ${area.controlPointY} ${area.nodeX} ${area.nodeY}`}
                  fill="none"
                  stroke={isActive ? "#A0CBEB" : "#42A0E7"}
                  strokeWidth={isActive ? "2.2" : "1.25"}
                  opacity={isActive ? "1" : "0.55"}
                  className={`transition-all duration-200 ${!isActive ? "hyderabad-conn-line" : ""}`}
                />

                {/* Optional Slow Traveling Energy Dot (Section 6) */}
                {hasTravelingDot && (
                  <circle r="2.2" fill="#FFFFFF" opacity="0">
                    <animateMotion
                      path={`M ${cx} ${cy} Q ${area.controlPointX} ${area.controlPointY} ${area.nodeX} ${area.nodeY}`}
                      dur={travelDuration}
                      repeatCount="indefinite"
                      begin={travelDelay}
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.85; 0.85; 0"
                      keyTimes="0; 0.15; 0.85; 1"
                      dur={travelDuration}
                      repeatCount="indefinite"
                      begin={travelDelay}
                    />
                  </circle>
                )}

                {/* Pill Background Badge Container */}
                <rect
                  x={area.nodeX - 14}
                  y={area.nodeY - 15}
                  width={badgeWidth}
                  height="30"
                  rx="15"
                  fill={isActive ? "#1B2F4D" : "#132034"}
                  fillOpacity={isActive ? "0.98" : "0.92"}
                  stroke={isActive ? "#A0CBEB" : "#2E4A70"}
                  strokeWidth={isActive ? "1.6" : "1"}
                  filter={isActive ? "url(#nodeGlow)" : undefined}
                  className="transition-all duration-200"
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
                >
                  {area.name}
                </text>

                {/* Node Target Outer Glow Ring */}
                <circle
                  cx={area.nodeX}
                  cy={area.nodeY}
                  r={isActive ? "11" : "8"}
                  fill="#42A0E7"
                  fillOpacity={isActive ? "0.4" : "0.22"}
                  className="transition-all duration-200"
                />

                {/* Node Solid Center Dot */}
                <circle
                  cx={area.nodeX}
                  cy={area.nodeY}
                  r="4"
                  fill="#FFFFFF"
                  stroke="#42A0E7"
                  strokeWidth="2"
                  filter={isActive ? "url(#nodeGlow)" : undefined}
                />
              </g>
            );
          })}

          {/* ============================================================== */}
          {/* CENTRAL HUB: Laptop Icon Surrounded by Pulsing Rings (Sec 5)   */}
          {/* ============================================================== */}
          <g className="hyderabad-central-hub" pointerEvents="none">
            {/* Radial Ambient Center Glow */}
            <circle cx={cx} cy={cy} r="75" fill="url(#centerHubGlow)" />

            {/* Soft Expanding Pulse Ring (Section 5) */}
            <circle
              cx={cx}
              cy={cy}
              r="44"
              fill="none"
              stroke="#42A0E7"
              strokeWidth="1.5"
              className="hyderabad-hub-pulse-ring"
            />

            {/* Outer Concentric Hub Ring */}
            <circle
              cx={cx}
              cy={cy}
              r="48"
              fill="none"
              stroke="#42A0E7"
              strokeWidth="1.2"
              opacity="0.38"
            />

            {/* Breathing Glow Inner Ring (Section 5) */}
            <circle
              cx={cx}
              cy={cy}
              r="40"
              fill="none"
              stroke="#A0CBEB"
              strokeWidth="1.8"
              className="hyderabad-hub-breathing-ring"
            />

            {/* Center Hub Core Disc (Solid & Sharp, Conceals Path Emergence) */}
            <circle
              cx={cx}
              cy={cy}
              r="32"
              fill="#132034"
              stroke="#42A0E7"
              strokeWidth="2"
            />

            {/* Stationary Sharp Laptop Device Icon */}
            <g transform={`translate(${cx - 12}, ${cy - 12})`} className="text-white">
              <rect
                width="18"
                height="12"
                x="3"
                y="4"
                rx="1.5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.8"
              />
              <line
                x1="1"
                x2="23"
                y1="19"
                y2="19"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

export default HyderabadCoverageNetwork;
