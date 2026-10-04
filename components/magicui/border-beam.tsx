import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

export function BorderBeam({
  className,
  size = 120,
  duration = 8,
  colorFrom = "#3b82f6",
  colorTo = "#a855f7",
}: {
  className?: string;
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 rounded-[inherit]", className)}>
      <div
        className="absolute inset-0 rounded-[inherit] p-px"
        style={
          {
            background: `conic-gradient(from 0deg, transparent 0%, ${colorFrom} 12%, ${colorTo} 24%, transparent 36%)`,
            animation: `border-beam-spin ${duration}s linear infinite`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1.5px",
          } as CSSProperties
        }
      />
      <style>{`@keyframes border-beam-spin { to { filter: hue-rotate(360deg); transform: rotate(360deg); } }`}</style>
      <span className="hidden">{size}</span>
    </div>
  );
}
