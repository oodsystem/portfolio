'use client'

import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface SectionWrapperProps {
  id: string
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
}

export default function SectionWrapper({
  id,
  children,
  className,
  title,
  subtitle,
}: SectionWrapperProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section
      id={id}
      ref={ref}
      className={cn('py-20 sm:py-24 px-4 sm:px-6 lg:px-8', className)}
    >
      <div className="max-w-6xl mx-auto">
        {(title || subtitle) && (
          <div
            className={cn(
              'mb-14 transition-all duration-700',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            {subtitle && (
              <p className="text-accent font-mono text-sm mb-3 tracking-wider uppercase font-semibold">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display">
                {title}
              </h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
