import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'accent' | 'green'
  className?: string
}

const variants = {
  default: 'bg-tertiary text-slate-300 border-slate-700',
  accent: 'bg-accent/10 text-accent border-accent/30',
  green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
