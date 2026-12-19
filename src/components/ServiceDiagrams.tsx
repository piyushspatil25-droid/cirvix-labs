"use client";

import React from "react";
import { motion } from "framer-motion";

export type ServiceDiagramKey =
  | "pcb"
  | "embedded"
  | "prototyping"
  | "manufacturing"
  | "electronics"
  | "validation";

interface ServiceDiagramProps {
  type: ServiceDiagramKey;
  className?: string;
  active?: boolean;
}

/**
 * Unique technical line-art SVG diagrams for each engineering capability.
 * Traces draw smoothly into view on scroll and animate live electrical
 * signal packets when hovered or active.
 */
export function ServiceDiagram({
  type,
  className = "h-28 w-full",
  active = false,
}: ServiceDiagramProps) {
  const drawTransition = {
    duration: 1.0,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  const pathInitial = { pathLength: 0.2, opacity: 0.6 };
  const pathInView = { pathLength: 1, opacity: 1 };

  switch (type) {
    case "pcb":
      return (
        <svg
          viewBox="0 0 280 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Subtle grid */}
          <path
            d="M0 28H280M0 56H280M0 84H280M70 0V112M140 0V112M210 0V112"
            stroke="#292E35"
            strokeWidth="0.6"
            strokeDasharray="2 4"
          />
          {/* Central IC package */}
          <rect
            x="112"
            y="32"
            width="56"
            height="48"
            rx="2"
            stroke={active ? "#FF873D" : "#F5F5F5"}
            strokeOpacity={active ? "0.9" : "0.65"}
            strokeWidth="1.2"
          />
          <rect
            x="122"
            y="42"
            width="36"
            height="28"
            rx="1"
            stroke="#FF873D"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <circle cx="127" cy="47" r="2" fill="#FF873D" />

          {/* Copper Traces */}
          <motion.path
            d="M112 44H80L64 28H24"
            stroke="#FF873D"
            strokeWidth="1.4"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={drawTransition}
          />
          <motion.path
            d="M112 56H52L36 72H18"
            stroke="#A1A7B0"
            strokeWidth="1.2"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.1 }}
          />
          <motion.path
            d="M112 68H86L72 86H42"
            stroke="#A1A7B0"
            strokeWidth="1.2"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.16 }}
          />
          <motion.path
            d="M168 44H202L218 28H256"
            stroke="#A1A7B0"
            strokeWidth="1.2"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.12 }}
          />
          <motion.path
            d="M168 56H226L242 72H262"
            stroke="#FF873D"
            strokeWidth="1.4"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.2 }}
          />
          <motion.path
            d="M168 68H198L212 88H244"
            stroke="#A1A7B0"
            strokeWidth="1.2"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.25 }}
          />

          {/* Live animated signal pulse along primary copper traces */}
          <motion.path
            d="M24 28H64L80 44H112"
            stroke="#FF873D"
            strokeWidth="2.4"
            strokeDasharray="16 140"
            animate={{
              strokeDashoffset: active ? [156, 0] : [156, 0],
              opacity: active ? 1 : 0.45,
            }}
            transition={{
              duration: active ? 1.2 : 3.2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.path
            d="M168 56H226L242 72H262"
            stroke="#FF873D"
            strokeWidth="2.4"
            strokeDasharray="16 140"
            animate={{
              strokeDashoffset: [156, 0],
              opacity: active ? 1 : 0.45,
            }}
            transition={{
              duration: active ? 1.2 : 3.2,
              repeat: Infinity,
              ease: "linear",
              delay: 0.4,
            }}
          />

          {/* Vias */}
          {[
            [24, 28, true],
            [18, 72, false],
            [42, 86, false],
            [256, 28, false],
            [262, 72, true],
            [244, 88, false],
          ].map(([cx, cy, accent], i) => (
            <g key={i}>
              <circle
                cx={cx as number}
                cy={cy as number}
                r="4"
                fill="#0B0D10"
                stroke={accent || active ? "#FF873D" : "#A1A7B0"}
                strokeWidth="1.2"
              />
              <circle
                cx={cx as number}
                cy={cy as number}
                r="1.4"
                fill={accent ? "#FF873D" : "#F5F5F5"}
              />
            </g>
          ))}
        </svg>
      );

    case "embedded":
      return (
        <svg
          viewBox="0 0 280 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* MCU Die Outline */}
          <rect
            x="32"
            y="24"
            width="64"
            height="64"
            rx="2"
            stroke={active ? "#FF873D" : "#F5F5F5"}
            strokeOpacity={active ? "0.9" : "0.65"}
            strokeWidth="1.2"
          />
          <rect
            x="44"
            y="36"
            width="40"
            height="40"
            stroke="#292E35"
            strokeWidth="1"
          />
          {[32, 46, 60, 74].map((y) => (
            <React.Fragment key={y}>
              <line x1="22" y1={y} x2="32" y2={y} stroke="#A1A7B0" strokeWidth="1.2" />
              <line x1="96" y1={y} x2="108" y2={y} stroke="#A1A7B0" strokeWidth="1.2" />
            </React.Fragment>
          ))}
          <text
            x="64"
            y="60"
            textAnchor="middle"
            fill="#FF873D"
            fontSize="10"
            fontFamily="monospace"
            letterSpacing="1"
          >
            MCU
          </text>

          {/* Digital Timing / Bus Waveforms */}
          <motion.path
            d="M116 34H136V22H158V34H178V22H200V34H224V22H256"
            stroke="#FF873D"
            strokeWidth="1.4"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={drawTransition}
          />
          {/* Traveling clock edge sweep */}
          <motion.path
            d="M116 34H136V22H158V34H178V22H200V34H224V22H256"
            stroke="#F5F5F5"
            strokeWidth="2"
            strokeDasharray="20 200"
            animate={{
              strokeDashoffset: [220, 0],
              opacity: active ? 0.95 : 0.35,
            }}
            transition={{
              duration: active ? 1.4 : 3.4,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.path
            d="M116 58H146V46H188V58H214V46H236V58H256"
            stroke="#A1A7B0"
            strokeWidth="1.2"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.14 }}
          />
          <motion.path
            d="M116 82H132L140 72H172L180 82H212L220 72H256"
            stroke="#A1A7B0"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.24 }}
          />
          <circle cx="256" cy="22" r="2.5" fill="#FF873D" />
          <circle cx="256" cy="58" r="2.5" fill="#A1A7B0" />
          <circle cx="256" cy="72" r="2.5" fill="#A1A7B0" />
        </svg>
      );

    case "prototyping":
      return (
        <svg
          viewBox="0 0 280 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Isometric 3-layer hardware stack — gently separates on hover */}
          <motion.path
            d="M140 16L228 42L140 68L52 42L140 16Z"
            stroke="#FF873D"
            strokeWidth="1.4"
            fill="rgba(255,135,61,0.06)"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            animate={{ y: active ? -5 : 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M140 38L228 64L140 90L52 64L140 38Z"
            stroke="#F5F5F5"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.15 }}
          />
          <motion.path
            d="M52 78L140 104L228 78"
            stroke="#A1A7B0"
            strokeOpacity="0.55"
            strokeWidth="1.1"
            strokeDasharray="3 3"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            animate={{ y: active ? 4 : 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
          <line x1="140" y1="12" x2="140" y2="104" stroke="#292E35" strokeDasharray="2 3" />
          <line x1="52" y1="42" x2="52" y2="78" stroke="#A1A7B0" strokeOpacity="0.45" />
          <line x1="228" y1="42" x2="228" y2="78" stroke="#A1A7B0" strokeOpacity="0.45" />
          <motion.circle
            cx="140"
            cy="42"
            r="3"
            fill="#FF873D"
            animate={{ y: active ? -5 : 0 }}
            transition={{ duration: 0.35 }}
          />
        </svg>
      );

    case "manufacturing":
      return (
        <svg
          viewBox="0 0 280 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* PCB Panelization Grid */}
          <rect
            x="28"
            y="18"
            width="224"
            height="76"
            rx="2"
            stroke="#292E35"
            strokeWidth="1.2"
          />
          {/* AOI Optical Inspection Laser Scan Line */}
          <motion.line
            x1="48"
            y1="24"
            x2="48"
            y2="88"
            stroke="#FF873D"
            strokeWidth="1.2"
            animate={{
              x: active ? [0, 184, 0] : [0, 184, 0],
              opacity: active ? 0.85 : 0.28,
            }}
            transition={{
              duration: active ? 2.2 : 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {[
            [40, 28],
            [240, 28],
            [40, 84],
            [240, 84],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="4" stroke="#FF873D" strokeWidth="1" />
              <circle cx={cx} cy={cy} r="1.4" fill="#FF873D" />
            </g>
          ))}
          {[56, 114, 172].map((x, idx) => (
            <motion.rect
              key={x}
              x={x}
              y="32"
              width="48"
              height="48"
              rx="1.5"
              stroke={idx === 1 || active ? "#FF873D" : "#A1A7B0"}
              strokeOpacity={idx === 1 ? "1" : active ? "0.7" : "0.75"}
              strokeWidth={idx === 1 ? "1.4" : "1.1"}
              fill={idx === 1 ? "rgba(255,135,61,0.06)" : "none"}
              initial={pathInitial}
              whileInView={pathInView}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...drawTransition, delay: idx * 0.12 }}
            />
          ))}
          <line x1="104" y1="56" x2="114" y2="56" stroke="#F5F5F5" strokeDasharray="2 2" />
          <line x1="162" y1="56" x2="172" y2="56" stroke="#F5F5F5" strokeDasharray="2 2" />
        </svg>
      );

    case "electronics":
      return (
        <svg
          viewBox="0 0 280 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <motion.path
            d="M24 56H54L62 44L72 68L82 44L92 68L100 56H126"
            stroke="#A1A7B0"
            strokeWidth="1.3"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={drawTransition}
          />
          <motion.polygon
            points="126,28 126,84 176,56"
            stroke="#FF873D"
            strokeWidth="1.4"
            fill="rgba(255,135,61,0.05)"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.15 }}
          />
          <motion.path
            d="M176 56H256"
            stroke="#F5F5F5"
            strokeWidth="1.3"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...drawTransition, delay: 0.22 }}
          />
          <circle cx="24" cy="56" r="3" fill="#A1A7B0" />
          <circle cx="256" cy="56" r="3" fill="#FF873D" />
        </svg>
      );

    case "validation":
      return (
        <svg
          viewBox="0 0 280 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="24"
            y="16"
            width="232"
            height="80"
            rx="2"
            stroke="#292E35"
            strokeWidth="1.1"
          />
          <path
            d="M24 56H256M82 16V96M140 16V96M198 16V96"
            stroke="#292E35"
            strokeDasharray="2 4"
          />
          <motion.path
            d="M28 76H74L84 26L94 44L104 34L114 38H252"
            stroke="#FF873D"
            strokeWidth="1.6"
            initial={pathInitial}
            whileInView={pathInView}
            viewport={{ once: true, amount: 0.2 }}
            transition={drawTransition}
          />
          <circle cx="84" cy="26" r="3" fill="#FF873D" />
        </svg>
      );
  }
}
