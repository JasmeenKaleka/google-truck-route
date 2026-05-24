import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
} & ComponentPropsWithoutRef<typeof Link>;

const variants = {
  primary: "bg-[#FF7A00] text-[#081120] shadow-[0_18px_55px_rgba(255,122,0,0.28)] hover:bg-[#ff9330]",
  secondary: "border border-white/10 bg-white/[0.08] text-white hover:bg-white/[0.12]",
  ghost: "text-slate-200 hover:bg-white/[0.08]"
};

export function Button({ href, children, variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-bold transition duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
