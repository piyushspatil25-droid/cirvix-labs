import React from "react";
import Link from "next/link";
import { CornerDownRight } from "lucide-react";

type ActionButtonVariant = "primary" | "secondary" | "light";
type ActionButtonSize = "sm" | "md";

interface BaseProps {
  children: React.ReactNode;
  variant?: ActionButtonVariant;
  size?: ActionButtonSize;
  className?: string;
  ariaLabel?: string;
}

interface LinkActionProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface ButtonActionProps extends BaseProps {
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export type ActionButtonProps = LinkActionProps | ButtonActionProps;

/**
 * Engineered split-box button inspired by technical industrial UI:
 * A square arrow-icon box paired beside a crisp uppercase label box,
 * with a directional arrow slide animation on hover.
 */
export function ActionButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ariaLabel,
  ...rest
}: ActionButtonProps) {
  const isPrimary = variant === "primary";
  const isLight = variant === "light";

  const heightClass = size === "sm" ? "h-10 min-h-[40px]" : "h-12 min-h-[48px]";
  const iconBoxSize = size === "sm" ? "w-10" : "w-12";
  const labelPadding = size === "sm" ? "px-4 text-[11px]" : "px-5 text-xs";

  const boxBase = isPrimary
    ? "bg-[#FF873D] text-[#0B0D10] border border-[#FF873D] group-hover:bg-[#FF9A5C] group-hover:border-[#FF9A5C]"
    : isLight
    ? "bg-[#F5F5F5] text-[#0B0D10] border border-[#F5F5F5] group-hover:bg-[#FF873D] group-hover:border-[#FF873D]"
    : "bg-[#0B0D10]/70 text-[#F5F5F5] border border-[#292E35] group-hover:border-[#FF873D]/80 group-hover:text-[#F5F5F5]";

  const iconTint = isPrimary || isLight ? "text-[#0B0D10]" : "text-[#FF873D]";

  const content = (
    <>
      <span
        className={`relative flex ${iconBoxSize} ${heightClass} shrink-0 items-center justify-center overflow-hidden rounded-[3px] transition-colors duration-200 ${boxBase}`}
        aria-hidden="true"
      >
        <CornerDownRight
          className={`h-3.5 w-3.5 transition-all duration-200 ease-out group-hover:translate-x-8 group-hover:opacity-0 ${iconTint}`}
          strokeWidth={2}
        />
        <CornerDownRight
          className={`absolute h-3.5 w-3.5 -translate-x-8 opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 ${iconTint}`}
          strokeWidth={2}
        />
      </span>
      <span
        className={`flex ${heightClass} items-center justify-center whitespace-nowrap rounded-[3px] font-medium uppercase tracking-[0.13em] transition-colors duration-200 ${labelPadding} ${boxBase}`}
      >
        {children}
      </span>
    </>
  );

  const wrapperClass = `group inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF873D] ${className}`;

  if ("href" in rest && rest.href) {
    if (rest.external) {
      return (
        <a
          href={rest.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={rest.onClick}
          className={wrapperClass}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={rest.href}
        aria-label={ariaLabel}
        onClick={rest.onClick}
        className={wrapperClass}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      disabled={rest.disabled}
      onClick={rest.onClick}
      aria-label={ariaLabel}
      className={`${wrapperClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {content}
    </button>
  );
}
