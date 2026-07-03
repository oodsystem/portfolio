import { cn } from '@/lib/utils'

interface DividerProps {
  className?: string
}

export default function Divider({ className }: DividerProps) {
  return (
    <div className={cn('w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent', className)} />
  )
}
