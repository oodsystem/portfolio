import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SITE_CONFIG } from '@/lib/utils'
import Divider from '@/components/ui/Divider'

export default function Footer() {
  return (
    <footer className="relative">
      <Divider />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-1 text-sm text-slate-500">
            Built with
            <span className="text-accent font-medium"> Next.js</span> &amp;
            <span className="text-accent font-medium"> Tailwind CSS</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-slate-500 hover:text-accent transition-colors"
              aria-label="Email"
            >
              <FiMail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
