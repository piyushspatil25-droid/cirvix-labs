import React from "react";

interface BrandMarkProps {
  className?: string;
}

/**
 * Clean vector recreation of the Cirvix Labs geometric "C" mark.
 * Sits transparently on dark surfaces (#0B0D10) with zero black box artifact.
 */
export function CirvixMark({ className = "h-8 w-auto" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 112 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle fold shadow on inner lower-left diagonal */}
      <polygon points="10,45 27,31 37,43 22,58" fill="#B8BDC4" />

      {/* Main upper-left to top white geometric C stroke */}
      <polygon
        points="42,6 68,6 57,23 43,23 21,45 10,56 10,33"
        fill="#F5F5F5"
      />

      {/* Lower-left to bottom white geometric C stroke */}
      <polygon
        points="21,45 36,61 54,61 65,74 30,74 10,54"
        fill="#F5F5F5"
      />

      {/* Four signature orange diagonal slash accents at top-right */}
      <polygon points="73,6 81,6 70,23 62,23" fill="#FF873D" />
      <polygon points="84,6 92,6 81,23 73,23" fill="#FF873D" />
      <polygon points="95,6 103,6 92,23 84,23" fill="#FF873D" />
      <polygon points="106,6 112,6 101,23 95,23" fill="#FF873D" />

      {/* Lower-right signature orange parallelogram block */}
      <polygon points="69,47 97,47 84,65 56,65" fill="#FF873D" />
    </svg>
  );
}

interface CirvixLogoProps {
  showTagline?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Full Cirvix Labs horizontal logo lockup:
 * Geometric C mark | Vertical divider | Wide CIRVIX (orange right-chevron X) + light LABS + optional tagline.
 */
export function CirvixLogo({
  showTagline = false,
  className = "",
  size = "md",
}: CirvixLogoProps) {
  const heightClass =
    size === "sm"
      ? showTagline
        ? "h-8"
        : "h-7"
      : size === "lg"
      ? showTagline
        ? "h-12"
        : "h-10"
      : showTagline
      ? "h-10"
      : "h-8";

  const viewBoxHeight = showTagline ? 104 : 80;

  return (
    <svg
      viewBox={`0 0 580 ${viewBoxHeight}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${heightClass} w-auto select-none ${className}`}
      role="img"
      aria-label="Cirvix Labs — From Concept to Creation"
    >
      {/* Geometric C Mark */}
      <g transform={showTagline ? "translate(0, 12)" : "translate(0, 0)"}>
        <polygon points="10,45 27,31 37,43 22,58" fill="#B8BDC4" />
        <polygon
          points="42,6 68,6 57,23 43,23 21,45 10,56 10,33"
          fill="#F5F5F5"
        />
        <polygon
          points="21,45 36,61 54,61 65,74 30,74 10,54"
          fill="#F5F5F5"
        />
        <polygon points="73,6 81,6 70,23 62,23" fill="#FF873D" />
        <polygon points="84,6 92,6 81,23 73,23" fill="#FF873D" />
        <polygon points="95,6 103,6 92,23 84,23" fill="#FF873D" />
        <polygon points="106,6 112,6 101,23 95,23" fill="#FF873D" />
        <polygon points="69,47 97,47 84,65 56,65" fill="#FF873D" />
      </g>

      {/* Thin vertical divider */}
      <rect
        x="128"
        y={showTagline ? "14" : "10"}
        width="1.75"
        height={showTagline ? "76" : "60"}
        fill="#F5F5F5"
        opacity="0.88"
      />

      {/* CIRVI (Bold wide white wordmark) */}
      <g transform={showTagline ? "translate(148, 18)" : "translate(148, 22)"}>
        {/* C */}
        <path
          d="M14 0H42V8.5H16C11.5 8.5 9.5 11 9.5 15V21C9.5 25 11.5 27.5 16 27.5H42V36H14C4.5 36 0 30.5 0 21.5V14.5C0 5.5 4.5 0 14 0Z"
          fill="#F5F5F5"
        />
        {/* I */}
        <rect x="52" y="0" width="9.5" height="36" fill="#F5F5F5" />
        {/* R */}
        <path
          d="M73 0H102C110 0 115 4.2 115 11.2C115 16.7 111.7 20.6 106 21.8L116 36H104.5L95.5 22.8H82.5V36H73V0ZM82.5 8V15.3H100.5C103.8 15.3 105.5 13.8 105.5 11.6C105.5 9.4 103.8 8 100.5 8H82.5Z"
          fill="#F5F5F5"
        />
        {/* V */}
        <path
          d="M121 0H131.8L145 25.5L158.2 0H169L150 36H140L121 0Z"
          fill="#F5F5F5"
        />
        {/* I */}
        <rect x="177" y="0" width="9.5" height="36" fill="#F5F5F5" />
        {/* X — left white chevron + right electric orange chevron */}
        <polygon
          points="196,0 208.5,0 220,18 208.5,36 196,36 210,18"
          fill="#F5F5F5"
        />
        <polygon
          points="242,0 229.5,0 218,18 229.5,36 242,36 228,18"
          fill="#FF873D"
        />

        {/* LABS (Light-weight wide-tracked geometric lettering) */}
        <g transform="translate(262, 1)" fill="#F5F5F5">
          {/* L */}
          <path d="M0 0H3.2V31.5H27V34.5H0V0Z" />
          {/* A */}
          <path d="M51 0H54.5L70 34.5H66.4L61.8 24H43.4L38.8 34.5H35.2L51 0ZM60.5 21L52.6 3.5L44.7 21H60.5Z" />
          {/* B */}
          <path d="M81 0H101.5C108 0 112 3.2 112 8.5C112 12.4 109.7 15.1 105.8 16.3C110.8 17.3 113.8 20.4 113.8 25.2C113.8 31.1 109.3 34.5 102.2 34.5H81V0ZM84.2 3V15.1H101C106 15.1 108.7 12.8 108.7 9C108.7 5.2 106 3 101 3H84.2ZM84.2 18V31.5H101.8C107.2 31.5 110.4 29.2 110.4 24.8C110.4 20.3 107.2 18 101.8 18H84.2Z" />
          {/* S */}
          <path d="M124 27.2C127 30.2 132 32 138.2 32C145.6 32 149.7 29.2 149.7 25.2C149.7 21.4 146.7 19.6 138.2 18.6L134.5 18.1C126.7 17.1 123.5 14.3 123.5 9.3C123.5 3.6 128.8 0 137.5 0C143.5 0 148.3 1.7 151.6 4.7L149.5 7.2C146.6 4.6 142.5 3 137.4 3C130.6 3 126.8 5.5 126.8 9.2C126.8 12.7 129.5 14.4 136.5 15.3L140.2 15.8C148.8 16.9 153 19.6 153 25C153 31 147.2 35 138 35C130.9 35 125.4 33 121.8 29.6L124 27.2Z" />
        </g>
      </g>

      {/* Optional Tagline: FROM CONCEPT TO CREATION. (with orange period) */}
      {showTagline && (
        <g transform="translate(149, 82)">
          <text
            x="0"
            y="0"
            fill="#E2E5EA"
            fontSize="12.5"
            fontWeight="400"
            letterSpacing="4.6"
            fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
          >
            FROM CONCEPT TO CREATION
            <tspan fill="#FF873D" fontWeight="700">
              .
            </tspan>
          </text>
        </g>
      )}
    </svg>
  );
}
