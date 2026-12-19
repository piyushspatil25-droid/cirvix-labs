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
 * Restrained industrial CTA button in Copper Orange (#C87945) / Deep Slate (#22292E).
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
      ? "h-10 min-h-[40px] px-4 text-[11px]"
      : "h-12 min-h-[48px] px-6 text-xs";

  const variantClass = isPrimary
    ? "bg-[#C87945] text-[#0B0E10] border border-[#C87945] hover:bg-[#A96A43] hover:border-[#A96A43]"
    : isLight
    ? "bg-[#F3F4F2] text-[#0B0E10] border border-[#F3F4F2] hover:bg-[#C87945] hover:border-[#C87945]"
    : "bg-transparent text-[#F3F4F2] border border-[#2E373E] hover:border-[#C87945] hover:bg-[#171C20]";

  const baseClass = `inline-flex items-center justify-center whitespace-nowrap rounded-[3px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87945] ${sizeClass} ${variantClass} ${className}`;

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
      className={`${baseClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {children}
    </button>
  );
}
