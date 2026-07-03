'use client'

import { useEffect, useState } from 'react'
import { FiArrowDown, FiGithub, FiLinkedin } from 'react-icons/fi'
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl animate-glow-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[100px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary border border-slate-800 text-sm text-slate-400 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for opportunities
          </div>

          {/* Name */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
            Hi, I&apos;m{' '}
            <GradientText>Saiyed Mubasshir</GradientText>
          </h1>

          {/* Title */}
          <p className="text-xl sm:text-2xl md:text-3xl text-slate-300 font-medium mb-6">
            Blockchain &amp; Full-Stack Developer
          </p>

          {/* University */}
          <p className="text-base sm:text-lg text-slate-500 mb-4">
            {SITE_CONFIG.university} &middot; {SITE_CONFIG.ethGlobal}
          </p>

          {/* Description */}
          <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-base sm:text-lg leading-relaxed">
            I build decentralized applications and full-stack platforms.
            Passionate about blockchain technology, real-time systems, and
            creating tools that make a difference.
          </p>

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
              className="p-3 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all duration-200"
              aria-label="GitHub"
            >
              <FiGithub size={22} />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <FiArrowDown className="text-slate-600" size={20} />
      </div>
    </section>
  )
}
