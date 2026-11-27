"use client";

import { CalendarCheck } from "lucide-react";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  className?: string;
  type?: "button" | "submit";
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
};

export function CtaButton({
  children,
  onClick,
  href,
  variant = "primary",
  size = "md",
  showIcon = true,
  className = "",
  type = "button",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric";

  const variants = {
    primary:
      "bg-electric text-white shadow-glow hover:bg-electric-bright ring-1 ring-electric-bright/40",
    secondary:
      "border border-electric/55 bg-electric/10 text-electric-bright shadow-[inset_0_0_20px_rgba(59,130,246,0.12)] hover:border-electric hover:bg-electric/15",
    ghost:
      "border border-white/15 bg-white/5 text-white hover:border-electric/40 hover:bg-electric/10",
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      {showIcon && variant === "primary" && (
        <CalendarCheck size={18} aria-hidden className="shrink-0" />
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
