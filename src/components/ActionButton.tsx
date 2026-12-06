import React from "react";
import Link from "next/link";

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
 * Clean single-piece engineered button used across all CTAs.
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

  const sizeClass =
    size === "sm"
      ? "h-10 min-h-[40px] px-5 text-[11px]"
      : "h-12 min-h-[48px] px-6 text-xs";

  const variantClass = isPrimary
    ? "bg-[#FF873D] text-[#0B0D10] border border-[#FF873D] hover:bg-[#FF9A5C] hover:border-[#FF9A5C]"
    : isLight
    ? "bg-[#F5F5F5] text-[#0B0D10] border border-[#F5F5F5] hover:bg-[#FF873D] hover:border-[#FF873D]"
    : "bg-[#0B0D10]/70 text-[#F5F5F5] border border-[#292E35] hover:border-[#FF873D]/80 hover:bg-[#151A22]";

  const baseClass = `inline-flex items-center justify-center whitespace-nowrap rounded-[3px] font-medium uppercase tracking-[0.13em] transition-all duration-200 hover:-translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF873D] ${sizeClass} ${variantClass} ${className}`;

  if ("href" in rest && rest.href) {
    if (rest.external) {
      return (
        <a
          href={rest.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={rest.onClick}
          className={baseClass}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={rest.href}
        aria-label={ariaLabel}
        onClick={rest.onClick}
        className={baseClass}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      disabled={rest.disabled}
      onClick={rest.onClick}
      aria-label={ariaLabel}
      className={`${baseClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0`}
    >
      {children}
    </button>
  );
}
