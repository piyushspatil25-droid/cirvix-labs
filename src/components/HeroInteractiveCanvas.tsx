"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface TraceSegment {
  points: Array<[number, number]>; // normalized 0..1 coordinates
  speed: number;
  offset: number;
  accent: boolean;
}

interface ProbeHotspot {
  id: string;
  code: string;
  label: string;
  detail: string;
  xPct: number;
  yPct: number;
}

const PROBE_HOTSPOTS: ProbeHotspot[] = [
  {
    id: "routing",
    code: "TP_01",
    label: "Multilayer PCB Routing",
    detail: "Impedance-controlled differential pairs, clean return paths, IPC-compliant layout.",
    xPct: 68,
    yPct: 30,
  },
  {
    id: "silicon",
    code: "TP_02",
    label: "Embedded Architecture",
    detail: "Deterministic MCU / SoC bring-up, RTOS firmware, and low-level peripheral drivers.",
    xPct: 79,
    yPct: 64,
  },
  {
    id: "validation",
    code: "TP_03",
    label: "Bench Validation & DFM",
    detail: "Signal integrity probing, thermal profiling, and turnkey manufacturing handoff.",
    xPct: 58,
    yPct: 66,
  },
];

// Engineered 45-degree mitred PCB bus traces across the hero canvas
const PCB_TRACES: TraceSegment[] = [
  {
    points: [
      [0.48, 0.14],
      [0.58, 0.14],
      [0.64, 0.22],
      [0.74, 0.22],
      [0.80, 0.30],
      [0.96, 0.30],
    ],
    speed: 0.14,
    offset: 0.0,
    accent: true,
  },
  {
    points: [
      [0.52, 0.26],
      [0.62, 0.26],
      [0.68, 0.34],
      [0.84, 0.34],
      [0.91, 0.44],
      [0.99, 0.44],
    ],
    speed: 0.11,
    offset: 0.35,
    accent: false,
  },
  {
    points: [
      [0.44, 0.56],
      [0.54, 0.56],
      [0.58, 0.66],
      [0.72, 0.66],
      [0.79, 0.64],
      [0.94, 0.64],
    ],
    speed: 0.16,
    offset: 0.62,
    accent: true,
  },
  {
    points: [
      [0.56, 0.80],
      [0.65, 0.80],
      [0.72, 0.72],
      [0.86, 0.72],
      [0.93, 0.80],
    ],
    speed: 0.12,
    offset: 0.18,
    accent: false,
  },
  {
    points: [
      [0.68, 0.06],
      [0.68, 0.20],
      [0.74, 0.28],
      [0.74, 0.52],
      [0.79, 0.58],
      [0.79, 0.86],
    ],
    speed: 0.13,
    offset: 0.48,
    accent: true,
  },
  {
    points: [
      [0.88, 0.08],
      [0.88, 0.24],
      [0.82, 0.32],
      [0.82, 0.50],
      [0.88, 0.58],
      [0.88, 0.88],
    ],
    speed: 0.095,
    offset: 0.78,
    accent: false,
  },
];

interface ClickPulse {
  x: number;
  y: number;
  startedAt: number;
}

function pointAlongPolyline(
  pts: Array<[number, number]>,
  t: number
): [number, number] {
  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1][0] - pts[i][0];
    const dy = pts[i + 1][1] - pts[i][1];
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }

  let target = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segLengths.length; i++) {
    if (target <= segLengths[i] || i === segLengths.length - 1) {
      const localT = segLengths[i] > 0 ? target / segLengths[i] : 0;
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * localT,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * localT,
      ];
    }
    target -= segLengths[i];
  }
  return pts[pts.length - 1];
}

interface HeroInteractiveCanvasProps {
  pointer: { x: number; y: number; active: boolean };
  pulseEvent: ClickPulse | null;
}

/**
 * Interactive 60fps PCB trace & signal packet overlay for the Hero section.
 * - Draws subtle 45-degree mitred copper routes with traveling orange signal pulses.
 * - Responds to cursor proximity by illuminating nearby vias and traces.
 * - Dispatches an electrical probe ripple when the user clicks the hero background.
 * - Renders 3 interactive engineering probe hotspots on desktop.
 */
export function HeroInteractiveCanvas({
  pointer,
  pulseEvent,
}: HeroInteractiveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef(pointer);
  const pulsesRef = useRef<ClickPulse[]>([]);
  const [activeHotspot, setActiveHotspot] = useState<string>("routing");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    pointerRef.current = pointer;
  }, [pointer]);

  useEffect(() => {
    if (pulseEvent) {
      pulsesRef.current = [...pulsesRef.current.slice(-4), pulseEvent];
    }
  }, [pulseEvent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawFrame = (nowMs: number) => {
      const nowSec = nowMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      const cur = pointerRef.current;
      const mouseX = cur.x * width;
      const mouseY = cur.y * height;

      // Filter active click pulses (1.2s lifetime)
      pulsesRef.current = pulsesRef.current.filter(
        (p) => nowMs - p.startedAt < 1200
      );

      // 1. Draw click ripple rings (oscilloscope probe trigger)
      for (const pulse of pulsesRef.current) {
        const age = (nowMs - pulse.startedAt) / 1200;
        const radius = 14 + age * 210;
        const alpha = (1 - age) * 0.55;
        ctx.beginPath();
        ctx.arc(pulse.x * width, pulse.y * height, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 135, 61, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Inner crisp echo ring
        if (age < 0.7) {
          const innerAlpha = (1 - age / 0.7) * 0.35;
          ctx.beginPath();
          ctx.arc(
            pulse.x * width,
            pulse.y * height,
            8 + age * 110,
            0,
            Math.PI * 2
          );
          ctx.strokeStyle = `rgba(245, 245, 245, ${innerAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // 2. Draw PCB trace bus lines + vias + traveling electrical packets
      for (const trace of PCB_TRACES) {
        const scaled = trace.points.map(
          ([nx, ny]) => [nx * width, ny * height] as [number, number]
        );

        // Compute closest distance from pointer to any node on this trace
        let minDist = Infinity;
        if (cur.active) {
          for (const [px, py] of scaled) {
            const d = Math.hypot(px - mouseX, py - mouseY);
            if (d < minDist) minDist = d;
          }
        }
        const proximity =
          cur.active && minDist < 220 ? 1 - minDist / 220 : 0;

        // Base copper trace
        ctx.beginPath();
        ctx.moveTo(scaled[0][0], scaled[0][1]);
        for (let i = 1; i < scaled.length; i++) {
          ctx.lineTo(scaled[i][0], scaled[i][1]);
        }
        const baseAlpha = trace.accent
          ? 0.28 + proximity * 0.42
          : 0.16 + proximity * 0.30;
        ctx.strokeStyle = trace.accent
          ? `rgba(255, 135, 61, ${baseAlpha.toFixed(3)})`
          : `rgba(245, 245, 245, ${baseAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.2 + proximity * 0.9;
        ctx.stroke();

        // Vias at endpoints and selected bend points
        const viaIndices = [0, scaled.length - 1];
        for (const vi of viaIndices) {
          const [vx, vy] = scaled[vi];
          const vDist = cur.active ? Math.hypot(vx - mouseX, vy - mouseY) : 999;
          const vBoost = vDist < 170 ? 1 - vDist / 170 : 0;

          ctx.beginPath();
          ctx.arc(vx, vy, 3.2 + vBoost * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = "#0B0D10";
          ctx.fill();
          ctx.strokeStyle =
            trace.accent || vBoost > 0.25
              ? `rgba(255, 135, 61, ${(0.45 + vBoost * 0.55).toFixed(3)})`
              : "rgba(161, 167, 176, 0.35)";
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(vx, vy, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = trace.accent ? "#FF873D" : "#F5F5F5";
          ctx.fill();
        }

        // Animated signal packet traveling along the trace
        if (!reduceMotion) {
          const boostSpeed = pulsesRef.current.length > 0 ? 1.9 : 1;
          const t = (nowSec * trace.speed * boostSpeed + trace.offset) % 1;
          const [sx, sy] = pointAlongPolyline(scaled, t);
          const [tailX, tailY] = pointAlongPolyline(
            scaled,
            Math.max(0, t - 0.09)
          );

          const grad = ctx.createLinearGradient(tailX, tailY, sx, sy);
          grad.addColorStop(0, "rgba(255, 135, 61, 0)");
          grad.addColorStop(
            1,
            trace.accent
              ? "rgba(255, 135, 61, 1)"
              : "rgba(245, 245, 245, 0.85)"
          );

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = grad;
          ctx.lineWidth = trace.accent ? 2.6 : 1.8;
          ctx.stroke();

          // Leading signal spark dot with crisp outer ring
          ctx.beginPath();
          ctx.arc(sx, sy, trace.accent ? 3.2 : 2.2, 0, Math.PI * 2);
          ctx.fillStyle = trace.accent ? "#FF873D" : "#F5F5F5";
          ctx.fill();
        }
      }

      // 3. Subtle pointer proximity crosshair reticle (desktop hover)
      if (cur.active && width >= 768) {
        const arm = 12;
        ctx.strokeStyle = "rgba(255, 135, 61, 0.42)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(mouseX - arm, mouseY);
        ctx.lineTo(mouseX - 4, mouseY);
        ctx.moveTo(mouseX + 4, mouseY);
        ctx.lineTo(mouseX + arm, mouseY);
        ctx.moveTo(mouseX, mouseY - arm);
        ctx.lineTo(mouseX, mouseY - 4);
        ctx.moveTo(mouseX, mouseY + 4);
        ctx.lineTo(mouseX, mouseY + arm);
        ctx.stroke();
      }

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const selectedHotspot =
    PROBE_HOTSPOTS.find((h) => h.id === activeHotspot) ?? PROBE_HOTSPOTS[0];

  const coordX = (pointer.x * 160).toFixed(1);
  const coordY = (pointer.y * 100).toFixed(1);

  return (
    <>
      {/* Live 60fps PCB Signal Canvas (sits behind foreground copy) */}
      <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="h-full w-full"
        />
      </div>

      {/* Interactive Hardware Inspection Probe Hotspots & Readout (Desktop, above frame) */}
      {mounted && (
        <div className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden lg:block">
          {PROBE_HOTSPOTS.map((spot) => {
            const isSelected = activeHotspot === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onMouseEnter={() => setActiveHotspot(spot.id)}
                onFocus={() => setActiveHotspot(spot.id)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveHotspot(spot.id);
                }}
                aria-label={`Inspect ${spot.label}`}
                style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 focus-visible:outline-2 focus-visible:outline-[#FF873D]"
              >
                <span className="relative flex h-6 w-6 items-center justify-center">
                  <span
                    className={`absolute inset-0 rounded-full border transition-all duration-300 ${
                      isSelected
                        ? "scale-125 border-[#FF873D] bg-[#FF873D]/15"
                        : "border-[#F5F5F5]/35 bg-[#0B0D10]/70 group-hover:scale-110 group-hover:border-[#FF873D]"
                    }`}
                  />
                  {isSelected && (
                    <span className="absolute inset-0 animate-ping rounded-full border border-[#FF873D]/60" />
                  )}
                  <span
                    className={`relative h-2 w-2 rounded-[1px] transition-colors ${
                      isSelected
                        ? "bg-[#FF873D]"
                        : "bg-[#F5F5F5]/80 group-hover:bg-[#FF873D]"
                    }`}
                  />
                </span>
                <span
                  className={`mt-1 block rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] tracking-[0.12em] backdrop-blur-sm transition-colors ${
                    isSelected
                      ? "border-[#FF873D]/70 bg-[#0B0D10]/90 text-[#FF873D]"
                      : "border-[#292E35] bg-[#0B0D10]/75 text-[#A1A7B0] group-hover:border-[#FF873D]/50 group-hover:text-[#F5F5F5]"
                  }`}
                >
                  {spot.code}
                </span>
              </button>
            );
          })}

          {/* Compact Live Probe Telemetry Readout Card (Top-Right of Hero Frame) */}
          <div className="pointer-events-auto absolute top-28 right-8 xl:right-12 w-72 rounded-[4px] border border-[#292E35] bg-[#0B0D10]/88 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-[#292E35] pb-2.5">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF873D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF873D]" />
                LIVE PROBE • {selectedHotspot.code}
              </span>
              <span className="font-mono text-[10px] text-[#6E7682]">
                {pointer.active ? `X:${coordX} Y:${coordY}` : "CLICK TO PULSE"}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedHotspot.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-3"
              >
                <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                  {selectedHotspot.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A7B0]">
                  {selectedHotspot.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-3 flex items-center gap-1.5 border-t border-[#292E35]/80 pt-2.5">
              {PROBE_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHotspot(spot.id);
                  }}
                  className={`flex-1 cursor-pointer rounded-[2px] border py-1 font-mono text-[10px] tracking-[0.1em] transition-colors ${
                    activeHotspot === spot.id
                      ? "border-[#FF873D] bg-[#FF873D]/15 text-[#FF873D]"
                      : "border-[#292E35] bg-[#14181E]/70 text-[#6E7682] hover:text-[#F5F5F5]"
                  }`}
                >
                  {spot.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
