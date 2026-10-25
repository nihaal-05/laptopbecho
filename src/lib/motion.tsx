"use client";

import React, { useState, useEffect, useRef, createContext, useContext } from "react";

/* ============================================================== */
/* MOTION DESIGN TOKENS & CURVES                                  */
/* ============================================================== */

export const MOTION_TOKENS = {
  micro: 140, // ms - Button press, toggle, input focus
  hover: 220, // ms - Card hover, link color, border tint
  reveal: 600, // ms - Content reveal, heading slide, card stagger
  section: 700, // ms - Large editorial section entrance
  ease: "cubic-bezier(0.22, 1, 0.36, 1)", // Premium spring-like ease-out curve
};

/* ============================================================== */
/* REDUCED MOTION HOOK                                            */
/* ============================================================== */

export function useReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return reducedMotion;
}

/* ============================================================== */
/* VIEWPORT INTERSECTION HOOK (Runs once per session)             */
/* ============================================================== */

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
): [React.RefObject<T | null>, boolean] {
  const { threshold = 0.15, rootMargin = "0px 0px -40px 0px", triggerOnce = true } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check if IntersectionObserver is available
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) {
            observer.unobserve(el);
          }
        } else if (!triggerOnce) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return [ref, inView];
}

/* ============================================================== */
/* SCROLL REVEAL COMPONENT                                        */
/* ============================================================== */

interface ScrollRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  durationMs?: number;
  yOffset?: number;
  className?: string;
  as?: React.ElementType;
}

export function ScrollReveal({
  children,
  delayMs = 0,
  durationMs = MOTION_TOKENS.reveal,
  yOffset = 16,
  className = "",
  as: Component = "div",
}: ScrollRevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.12 });
  const prefersReduced = useReducedMotion();

  const style: React.CSSProperties = prefersReduced
    ? {}
    : {
        opacity: inView ? 1 : 0,
        transform: inView ? "translate3d(0, 0, 0)" : `translate3d(0, ${yOffset}px, 0)`,
        transition: `opacity ${durationMs}ms ${MOTION_TOKENS.ease} ${delayMs}ms, transform ${durationMs}ms ${MOTION_TOKENS.ease} ${delayMs}ms`,
        willChange: inView ? "auto" : "opacity, transform",
      };

  return (
    <Component ref={ref} className={className} style={style}>
      {children}
    </Component>
  );
}

/* ============================================================== */
/* STAGGERED REVEAL CONTAINER                                     */
/* ============================================================== */

interface StaggerRevealProps {
  children: React.ReactNode[];
  staggerMs?: number;
  baseDelayMs?: number;
  className?: string;
}

export function StaggerReveal({
  children,
  staggerMs = 80,
  baseDelayMs = 0,
  className = "",
}: StaggerRevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const prefersReduced = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, index) => {
        const delay = baseDelayMs + index * staggerMs;
        const style: React.CSSProperties = prefersReduced
          ? {}
          : {
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
              transition: `opacity ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} ${delay}ms, transform ${MOTION_TOKENS.reveal}ms ${MOTION_TOKENS.ease} ${delay}ms`,
            };

        return (
          <div style={style} className="h-full">
            {child}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================== */
/* COUNT-UP ANIMATION FOR VERIFIED STATS                          */
/* ============================================================== */

interface CountUpProps {
  end: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  decimals?: number;
  className?: string;
}

export function CountUp({
  end,
  prefix = "",
  suffix = "",
  durationMs = 1200,
  decimals = 0,
  className = "",
}: CountUpProps) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.2 });
  const [value, setValue] = useState(0);
  const prefersReduced = useReducedMotion();
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    if (prefersReduced) {
      setValue(end);
      return;
    }

    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / durationMs, 1);
      // Ease-out cubic calculation
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setValue(Number((easeProgress * end).toFixed(decimals)));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setValue(end);
      }
    };

    requestAnimationFrame(step);
  }, [inView, end, durationMs, decimals, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
