import React from "react";

export function AppleLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 170 170" fill="currentColor">
      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.6-7.77-11.72-14.19-6.07-9.44-10.9-19.8-14.49-31.09-3.59-11.29-5.39-22.18-5.39-32.67 0-14.28 3.65-26.04 10.96-35.29 7.31-9.24 16.51-13.97 27.6-14.19 5.86 0 12.02 1.57 18.49 4.71 6.46 3.14 10.74 4.76 12.83 4.86 1.74 0 6.22-1.74 13.43-5.21 7.21-3.48 13.6-5.06 19.17-4.75 14.86.87 26.54 6.3 35.03 16.29-13.13 7.93-19.57 18.99-19.33 33.18.25 11.07 4.35 20.45 12.3 28.14 3.8 3.7 8.24 6.51 13.32 8.46-2.82 8.25-6.57 16.94-11.24 26.06zM119.22 33.16c0-7.27 2.61-14.28 7.82-21.03 5.22-6.75 11.79-11.2 19.72-13.36.11 1.09.16 2.06.16 2.93 0 7.28-2.77 14.45-8.31 21.52-5.54 7.07-12.22 11.45-20.04 13.14-.32-1.08-.48-2.14-.48-3.2z" />
    </svg>
  );
}

export function DellLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor">
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="6" />
      <text
        x="50"
        y="58"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="24"
        textAnchor="middle"
        letterSpacing="2"
        fill="currentColor"
      >
        DELL
      </text>
    </svg>
  );
}

export function HpLogo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor">
      <circle cx="50" cy="50" r="46" fill="currentColor" />
      <text
        x="48"
        y="62"
        fontFamily="sans-serif"
        fontStyle="italic"
        fontWeight="800"
        fontSize="36"
        textAnchor="middle"
        fill="#F8FAFD"
      >
        hp
      </text>
    </svg>
  );
}

export function LenovoLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <span className="font-extrabold tracking-tight text-[17px] text-[#172337] uppercase select-none">
      Lenovo
    </span>
  );
}

export function AsusLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <span className="font-black italic tracking-widest text-[16px] text-[#172337] uppercase select-none">
      ASUS
    </span>
  );
}

export function AcerLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <span className="font-black italic tracking-wide text-[16px] text-[#172337] lowercase select-none">
      acer
    </span>
  );
}

export function MsiLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <span className="font-black italic tracking-wider text-[17px] text-[#172337] lowercase select-none">
      msi
    </span>
  );
}

export function SamsungLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <span className="font-black tracking-wider text-[15px] text-[#172337] uppercase select-none">
      SAMSUNG
    </span>
  );
}

export function MicrosoftLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <div className="flex items-center gap-1.5 select-none">
      <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
        <span className="bg-[#172337] rounded-[1px] w-1.5 h-1.5" />
        <span className="bg-[#172337] rounded-[1px] w-1.5 h-1.5" />
        <span className="bg-[#172337] rounded-[1px] w-1.5 h-1.5" />
        <span className="bg-[#172337] rounded-[1px] w-1.5 h-1.5" />
      </div>
      <span className="font-semibold tracking-tight text-[15px] text-[#172337]">
        Microsoft
      </span>
    </div>
  );
}

export function LgLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <div className="flex items-center gap-1.5 select-none">
      <svg className="w-5 h-5" viewBox="0 0 100 100" fill="currentColor">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" />
        <circle cx="36" cy="38" r="6" fill="currentColor" />
        <path
          d="M62 30v40H36"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-black tracking-tight text-[16px] text-[#172337]">
        LG
      </span>
    </div>
  );
}
