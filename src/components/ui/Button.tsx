import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
};

type ButtonAsButton = BaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
};

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-charcoal hover:bg-gold-light active:bg-gold-dark focus-visible:ring-gold",
  secondary:
    "bg-forest text-cream hover:bg-forest-light active:bg-forest-dark focus-visible:ring-forest",
  outline:
    "border border-forest text-forest hover:bg-forest hover:text-cream focus-visible:ring-forest",
  ghost:
    "text-forest hover:bg-forest/10 focus-visible:ring-forest",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 py-2 sm:min-h-0 text-xs tracking-wider uppercase",
  md: "px-6 py-3 text-sm tracking-wide uppercase",
  lg: "px-8 py-4 text-sm tracking-widest uppercase",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-medium rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (props.href !== undefined) {
    if (/^(tel|mailto):/.test(props.href)) {
      return (
        <a href={props.href} className={classes}>
          {children}
        </a>
      );
    }
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
