"use client"

import { cn } from "@/lib/utils"

interface AnimatedProgressProps {
  value: number
  className?: string
}

export function AnimatedProgress({ value, className }: AnimatedProgressProps) {
  return (
    <div
      className={cn(
        "relative w-full rounded-full bg-white/8 overflow-hidden border border-white/10",
        className
      )}
    >
      <div
        className="h-full rounded-full bg-neon-gradient transition-all duration-1000 ease-out"
        style={{
          width: `${Math.min(value, 100)}%`,
        }}
      />
    </div>
  )
}
