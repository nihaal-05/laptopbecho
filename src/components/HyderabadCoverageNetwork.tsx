"use client";

import React, { useState } from "react";
import { LaptopIcon } from "@/components/Icons";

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

      {/* Interactive SVG Diagram Viewport */}
      <div className="relative w-full aspect-[540/490] max-w-[560px]">
        <svg
          viewBox="0 0 540 490"
          className="w-full h-full overflow-visible"
          aria-label="Interactive map representation of Hyderabad service coverage areas"
          role="img"
        >
          <defs>
            {/* Subtle radial glow for the center hub */}
            <radialGradient id="centerHubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#42A0E7" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#42A0E7" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#172337" stopOpacity="0" />
            </radialGradient>

            {/* Linear gradients for connector curves */}
            <linearGradient id="connectorGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A0CBEB" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#42A0E7" stopOpacity="0.4" />
            </linearGradient>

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

          {/* Background Concentric Orbital Rings */}
          <circle
            cx={cx}
            cy={cy}
            r="110"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="3 6"
            opacity="0.2"
          />
          <circle
            cx={cx}
            cy={cy}
            r="165"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.16"
          />
          <circle
            cx={cx}
            cy={cy}
            r="225"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1"
            strokeDasharray="2 7"
            opacity="0.12"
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

          {/* Sparse Constellation Micro-Nodes */}
          {[
            { x: 95, y: 130 },
            { x: 190, y: 80 },
            { x: 380, y: 90 },
            { x: 470, y: 220 },
            { x: 110, y: 410 },
            { x: 360, y: 430 },
            { x: 480, y: 400 },
          ].map((pt, i) => (
            <circle
              key={`micro-node-${i}`}
              cx={pt.x}
              cy={pt.y}
              r="2"
              fill="#A0CBEB"
              opacity="0.4"
            />
          ))}

          {/* ============================================================== */}
          {/* CURVED CONNECTIVITY PATHS TO THE 8 AREAS                       */}
          {/* ============================================================== */}
          {areas.map((area) => {
            const isActive = activeArea === area.id;
            return (
              <path
                key={`path-${area.id}`}
                d={`M ${cx} ${cy} Q ${area.controlPointX} ${area.controlPointY} ${area.nodeX} ${area.nodeY}`}
                fill="none"
                stroke={isActive ? "#A0CBEB" : "#42A0E7"}
                strokeWidth={isActive ? "2" : "1.25"}
                opacity={isActive ? "0.95" : "0.55"}
                className="transition-all duration-300"
              />
            );
          })}

          {/* ============================================================== */}
          {/* CENTRAL HUB: Concentric Glowing Rings + Laptop Outline Icon    */}
          {/* ============================================================== */}
          {/* Radial Ambient Center Glow */}
          <circle cx={cx} cy={cy} r="75" fill="url(#centerHubGlow)" pointerEvents="none" />

          {/* Outer Concentric Hub Rings */}
          <circle
            cx={cx}
            cy={cy}
            r="48"
            fill="none"
            stroke="#42A0E7"
            strokeWidth="1.2"
            opacity="0.4"
          />
          <circle
            cx={cx}
            cy={cy}
            r="40"
            fill="none"
            stroke="#A0CBEB"
            strokeWidth="1.8"
            opacity="0.8"
          />

          {/* Center Hub Core Disc */}
          <circle
            cx={cx}
            cy={cy}
            r="32"
            fill="#132034"
            stroke="#42A0E7"
            strokeWidth="2"
            className="transition-all duration-300"
          />

          {/* Central Laptop Device Icon */}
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

          {/* ============================================================== */}
          {/* 8 AREA MARKERS: Interactive Nodes & Pill Badges                */}
          {/* ============================================================== */}
          {areas.map((area) => {
            const isActive = activeArea === area.id;
            return (
              <g
                key={`marker-${area.id}`}
                className="cursor-pointer group"
                onMouseEnter={() => setActiveArea(area.id)}
                onMouseLeave={() => setActiveArea(null)}
                tabIndex={0}
                role="button"
                aria-label={`Coverage in ${area.name}`}
                onFocus={() => setActiveArea(area.id)}
                onBlur={() => setActiveArea(null)}
              >
                {/* Node Target Outer Glow Ring */}
                <circle
                  cx={area.nodeX}
                  cy={area.nodeY}
                  r={isActive ? "10" : "8"}
                  fill="#42A0E7"
                  fillOpacity={isActive ? "0.35" : "0.2"}
                  className="transition-all duration-200"
                />

                {/* Node Solid Center */}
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
        </svg>

        {/* ============================================================== */}
        {/* ACCESSIBLE HTML BADGE OVERLAYS                                 */}
        {/* ============================================================== */}
        {areas.map((area) => {
          const isActive = activeArea === area.id;
          // Calculate percentage coordinates relative to 540x490 viewBox
          const leftPct = (area.nodeX / 540) * 100;
          const topPct = (area.nodeY / 490) * 100;

          // Align badge neatly beside the node
          // If node is on the left side (x < 270), badge sits to the left or right?
          // In reference image:
          // Kukatpally: node on left, text to the right: badge spans x: 215 to 300
          // Ameerpet: node on left, text to the right
          // Secunderabad: node on left, text to the right
          // Banjara Hills: node on left, text to the right
          // Kondapur: node on left, text to the right
          // Madhapur: node on left, text to the right
          // Gachibowli: node on left, text to the right
          // HITEC City: node on left, text to the right
          // Every badge has the node dot on its left!
          return (
            <div
              key={`html-badge-${area.id}`}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: "translate(-14px, -50%)",
              }}
              onMouseEnter={() => setActiveArea(area.id)}
              onMouseLeave={() => setActiveArea(null)}
              className={`absolute flex items-center gap-2 pl-6 pr-3.5 py-1.5 rounded-full transition-all duration-200 border cursor-pointer select-none backdrop-blur-xs ${
                isActive
                  ? "bg-[#1B2F4D] border-[#A0CBEB] shadow-lg shadow-[#42A0E7]/20 scale-105"
                  : "bg-[#132034]/90 border-[#2E4A70] hover:border-[#42A0E7] shadow-md"
              }`}
            >
              <span className="text-[12px] sm:text-[13px] font-semibold text-white tracking-wide whitespace-nowrap">
                {area.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HyderabadCoverageNetwork;
