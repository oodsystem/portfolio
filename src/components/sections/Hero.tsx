'use client'

import { useEffect, useState } from 'react'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import Button from '@/components/ui/Button'
import GradientText from '@/components/ui/GradientText'
import { SITE_CONFIG } from '@/lib/utils'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 z-0">
        {/* Subtle red glow orbs */}
        <div className="absolute top-[15%] left-[10%] w-[600px] h-[600px] bg-red-100/40 rounded-full blur-[150px] animate-glow-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-red-50/60 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[50%] right-[25%] w-[300px] h-[300px] bg-orange-100/30 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: '4s' }} />

        {/* Hex grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hex" width="60" height="52" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
              <polygon points="30,2 55,15 55,37 30,50 5,37 5,15" fill="none" stroke="#dc2626" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex)" />
        </svg>

        {/* Floating animated line charts */}
        <svg className="absolute top-[12%] left-[5%] w-80 h-40 opacity-[0.08] animate-float" viewBox="0 0 320 160">
          <polyline points="0,120 40,80 80,100 120,40 160,90 200,20 240,70 280,30 320,60" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="120" cy="40" r="3" fill="#dc2626" opacity="0.6" />
          <circle cx="200" cy="20" r="3" fill="#dc2626" opacity="0.6" />
        </svg>

        <svg className="absolute bottom-[15%] right-[8%] w-64 h-32 opacity-[0.06] animate-float" style={{ animationDelay: '3s' }} viewBox="0 0 260 130">
          <polyline points="0,100 30,60 60,80 90,30 120,70 150,20 180,50 210,10 240,40 260,25" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="90" cy="30" r="3" fill="#ef4444" opacity="0.6" />
          <circle cx="150" cy="20" r="3" fill="#ef4444" opacity="0.6" />
        </svg>

        {/* Small hex decorations */}
        <svg className="absolute top-[8%] right-[12%] w-20 h-20 opacity-[0.04] animate-float" viewBox="0 0 80 80" style={{ animationDelay: '1.5s' }}>
          <polygon points="40,5 75,22.5 75,57.5 40,75 5,57.5 5,22.5" fill="none" stroke="#dc2626" strokeWidth="0.8" />
          <polygon points="40,15 60,27.5 60,52.5 40,65 20,52.5 20,27.5" fill="none" stroke="#f97316" strokeWidth="0.4" />
        </svg>

        <svg className="absolute bottom-[12%] left-[15%] w-14 h-14 opacity-[0.03] animate-float" viewBox="0 0 60 60" style={{ animationDelay: '4s' }}>
          <polygon points="30,3 57,16.5 57,43.5 30,57 3,43.5 3,16.5" fill="none" stroke="#dc2626" strokeWidth="0.6" />
        </svg>

        <svg className="absolute top-[45%] left-[75%] w-16 h-16 opacity-[0.03] animate-float" viewBox="0 0 64 64" style={{ animationDelay: '5s' }}>
          <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="none" stroke="#ef4444" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-200 text-sm text-red-600 mb-8 font-medium">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Open to opportunities
          </div>

          {/* Name */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight text-gray-900">
            Hi, I&apos;m{' '}
            <GradientText>Mahmood Rahman</GradientText>
          </h1>

          {/* Title */}
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-600 font-medium mb-6">
            Senior Full-Stack Developer
          </p>

          {/* University */}
          <p className="text-base sm:text-lg text-gray-400 mb-4">
            {SITE_CONFIG.university} &middot; B.Sc. CSE
          </p>

          {/* Description */}
          <p className="text-gray-500 max-w-2xl mx-auto mb-10 text-base sm:text-lg leading-relaxed">
            I build scalable web applications across healthcare, fintech, and SaaS.
            Passionate about real-time systems, cloud architecture, and building tools
            that serve 500K+ users with sub-100ms latency.
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-6 sm:gap-8 mb-12">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-red-500 font-display">4+</p>
              <p className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">Years Exp</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-red-500 font-display">500K+</p>
              <p className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">DAU Served</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-red-500 font-display">15+</p>
              <p className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">Projects</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button href="#projects" size="lg">
              View Projects
              <FiArrowDown size={18} />
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Get in Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
              aria-label="GitHub"
            >
              <FiGithub size={22} />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={22} />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="p-3 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
              aria-label="Email"
            >
              <FiMail size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <FiArrowDown className="text-gray-300" size={20} />
      </div>
    </section>
  )
}
