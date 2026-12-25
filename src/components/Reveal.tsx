"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * Content is visible in the server HTML. Only elements still below the fold
 * once JavaScript runs are hidden and animated in, so a slow or missing script
 * never leaves an empty page.
 */
export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const motion =
    state === "hidden"
      ? "translate-y-6 opacity-0 print:translate-y-0 print:opacity-100"
      : state === "shown"
        ? "translate-y-0 opacity-100 transition-all duration-700 ease-out"
        : "";

  return (
    <div
      ref={ref}
      className={`${motion} ${className}`}
      style={state === "shown" ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
