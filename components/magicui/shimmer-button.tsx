"use client";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

export function ShimmerButton({ className, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white active:scale-97",
        "dark:bg-white dark:text-zinc-900",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full animate-[shimmer_2.2s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
      <style>{`@keyframes shimmer { 100% { transform: translateX(100%); } }`}</style>
    </button>
  );
}
