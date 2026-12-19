"use client";

import React, { useState } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Engineered card wrapper with a subtle cursor-tracking warm orange sheen
 * that responds smoothly to pointer movement without heavy blur or neon glow.
 */
export function SpotlightCard({
  children,
  className = "",
}: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`tech-card relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(255, 135, 61, 0.11), transparent 65%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
