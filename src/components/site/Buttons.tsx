import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center px-6 text-[13px] font-medium tracking-[0.02em] transition-colors";

export function BtnPrimary({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link to={to} className={cn(base, "bg-ink text-paper hover:bg-ink/90", className)}>
      {children}
    </Link>
  );
}

export function BtnOutline({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(base, "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper", className)}
    >
      {children}
    </Link>
  );
}

export function BtnLime({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link to={to} className={cn(base, "bg-lime text-ink hover:bg-lime/90", className)}>
      {children}
    </Link>
  );
}

export function SubmitBtn({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button type="submit" className={cn(base, "bg-ink text-paper hover:bg-ink/90", className)}>
      {children}
    </button>
  );
}
