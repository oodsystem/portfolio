'use client'

import { Project } from '@/data/projects'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { HiOutlineCube } from 'react-icons/hi'
import TechBadge from './TechBadge'
import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import { useInView } from '@/hooks/useInView'

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      className={cn(
        'glass-card rounded-xl p-6 sm:p-8 transition-all duration-500 glow-hover group',
        project.featured && 'gradient-border border-l-2 border-l-accent sm:col-span-full',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              'w-10 h-10 rounded-lg flex items-center justify-center',
              project.category === 'blockchain'
                ? 'bg-blue-500/10 text-blue-400'
                : 'bg-violet-500/10 text-violet-400'
            )}
          >
            <HiOutlineCube size={22} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-white transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-muted">{project.subtitle}</p>
          </div>
        </div>
        {project.featured && (
          <Badge variant="accent">Featured</Badge>
        )}
      </div>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed mb-5">
        {project.description}
      </p>

      {/* Highlights */}
      <ul className="space-y-2 mb-5">
        {project.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
            {h}
          </li>
        ))}
      </ul>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <TechBadge key={t} name={t} category={project.category} />
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-400 hover:text-white bg-tertiary rounded-lg border border-slate-700 hover:border-accent transition-all duration-200"
          >
            <FiGithub size={16} />
            View Code
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
          >
            <FiExternalLink size={16} />
            Live Demo
          </a>
        )}
      </div>
    </div>
  )
}
