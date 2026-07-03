import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  gradient?: boolean
  hover?: boolean
}

export default function Card({
  children,
  className,
  gradient = false,
  hover = true,
}: CardProps) {
  return (
    <div
      className={cn(
        'glass-card rounded-xl p-6',
        hover && 'glow-hover',
        gradient && 'gradient-border',
        className
      )}
    >
      {children}
    </div>
  )
}
