'use client'

import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi'
import SectionWrapper from '@/components/layout/SectionWrapper'
import Card from '@/components/ui/Card'
import { SITE_CONFIG } from '@/lib/utils'
import { useInView } from '@/hooks/useInView'
import { useState } from 'react'

export default function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const name = formData.get('name') || ''
    const email = formData.get('email') || ''
    const subject = formData.get('subject') || ''
    const message = formData.get('message') || ''

    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject as string
    )}&body=${encodeURIComponent(
      `From: ${name} (${email})

${message}`
    )}`

    window.location.href = mailtoUrl
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <SectionWrapper
      id="contact"
      subtitle="Get in Touch"
      title="Let’s Build Together"
    >
      <div
        ref={ref}
        className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Left - Info */}
        <div className="space-y-6">
          <p className="text-slate-400 text-lg leading-relaxed">
            I’m always open to discussing new projects, creative ideas, or
            opportunities to be part of something amazing in blockchain and
            full-stack development.
          </p>

          <div className="space-y-4 pt-4">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center gap-4 p-4 glass-card rounded-xl group hover:border-accent/50 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                <FiMail size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Email</p>
                <p className="text-sm text-slate-200">{SITE_CONFIG.email}</p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 glass-card rounded-xl group hover:border-accent/50 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                <FiGithub size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">GitHub</p>
                <p className="text-sm text-slate-200">github.com/oodsystem</p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 glass-card rounded-xl group hover:border-accent/50 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                <FiLinkedin size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">LinkedIn</p>
                <p className="text-sm text-slate-200">linkedin.com/in/saiyed-mubasshir</p>
              </div>
            </a>
          </div>
        </div>

        {/* Right - Form */}
        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs text-slate-500 uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  type="text" id="name" name="name" required
                  className="w-full px-4 py-3 bg-tertiary border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs text-slate-500 uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email" id="email" name="email" required
                  className="w-full px-4 py-3 bg-tertiary border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs text-slate-500 uppercase tracking-wider mb-2">
                Subject
              </label>
              <input
                type="text" id="subject" name="subject" required
                className="w-full px-4 py-3 bg-tertiary border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-colors"
                placeholder="Project collaboration"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs text-slate-500 uppercase tracking-wider mb-2">
                Message
              </label>
              <textarea
                id="message" name="message" rows={5} required
                className="w-full px-4 py-3 bg-tertiary border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-colors resize-none"
                placeholder="Tell me about your project or idea..."
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition-all duration-200 shadow-lg shadow-accent/25"
            >
              {submitted ? (
                'Email client opened!'
              ) : (
                <>
                  Send Message
                  <FiSend size={16} />
                </>
              )}
            </button>

            <p className="text-xs text-slate-600 text-center">
              Opens your email client with the form details pre-filled
            </p>
          </form>
        </Card>
      </div>
    </SectionWrapper>
  )
}
