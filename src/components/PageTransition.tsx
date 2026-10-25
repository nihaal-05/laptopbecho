"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/lib/motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <div
      key={pathname}
      className="page-transition-wrapper flex-1 flex flex-col w-full"
    >
      {children}
    </div>
  );
}
