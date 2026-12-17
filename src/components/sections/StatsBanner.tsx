'use client'

import { useInView } from '@/hooks/useInView'
import { FiZap, FiUsers, FiCode, FiGlobe } from 'react-icons/fi'

const stats = [
  { icon: <FiCode size={20} />, value: '6+', label: 'Projects Built', color: 'text-accent' },
  { icon: <FiUsers size={20} />, value: '5', label: 'Leadership Roles', color: 'text-orange-500' },
  { icon: <FiGlobe size={20} />, value: '3', label: 'Certifications', color: 'text-crimson-600' },
  { icon: <FiZap size={20} />, value: '4+', label: 'Years Experience', color: 'text-accent' },
]

export default function StatsBanner() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-r from-crimson-50 via-white to-crimson-50 border-y border-crimson-100"
    >
      {/* Decorative hex pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hex-banner" width="50" height="44" patternUnits="userSpaceOnUse" patternTransform="scale(1.2)">
              <polygon points="25,2 47,13 47,32 25,42 3,32 3,13" fill="none" stroke="#dc2626" strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex-banner)" />
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto">
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-6 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-white/80 border border-crimson-100/50 hover:border-crimson-200 transition-all duration-300 hover:shadow-md"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className={`${stat.color} mb-3 flex justify-center`}>
                {stat.icon}
              </div>
              <p className={`text-3xl sm:text-4xl font-bold ${stat.color} font-display`}>
                {stat.value}
              </p>
              <p className="text-sm text-gray-500 mt-1 uppercase tracking-wider font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
