"use client"

import type { ElementType, ReactNode } from "react"
import { cn } from "@/lib/utils"
import { useReveal } from "@/hooks/use-reveal"

type RevealProps = {
  as?: ElementType
  children: ReactNode
  className?: string
  stagger?: boolean
  threshold?: number
}

export function Reveal({
  as: Tag = "div",
  children,
  className,
  stagger = false,
  threshold = 0.15,
}: RevealProps) {
  const ref = useReveal<HTMLElement>(threshold)
  return (
    <Tag
      ref={ref as never}
      className={cn(stagger ? "reveal-stagger" : "reveal", className)}
    >
      {children}
    </Tag>
  )
}
