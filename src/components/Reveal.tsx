"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Hydration-safe scroll-reveal wrapper (fade + subtle 24px rise).
 * - Renders identically on server and initial client pass (zero hydration mismatch).
 * - Elements already in or above the viewport stay visible immediately.
 * - Elements below the fold smoothly glide in once intersecting (with 120px pre-trigger margin).
 * - Respects `prefers-reduced-motion` natively.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const rect = el.getBoundingClientRect();
    // Only hide elements that start well below the current fold
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setHidden(false);
            observer.disconnect();
            break;
          }
        }
      },
      {
        rootMargin: "120px 0px -20px 0px",
        threshold: 0.01,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? `translate3d(0, ${y}px, 0)` : "translate3d(0, 0, 0)",
        transition: `opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.round(
          delay * 1000
        )}ms, transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.round(
          delay * 1000
        )}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}
