'use client'

import SectionWrapper from '@/components/layout/SectionWrapper'
import { experiences } from '@/data/experience'
import { education, certifications } from '@/data/education'
import { skillCategories } from '@/data/skills'
import Badge from '@/components/ui/Badge'
import { useInView } from '@/hooks/useInView'
import { FiAward, FiBookOpen, FiBriefcase } from 'react-icons/fi'

export default function Resume() {
  return (
    <SectionWrapper
      id="resume"
      subtitle="Experience"
      title="My Journey"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Experience Timeline */}
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-200 mb-6">
            <FiBriefcase className="text-accent" size={20} />
            Experience
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-800" />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <TimelineItem key={i} experience={exp} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Education & Certifications */}
        <div>
          {/* Education */}
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-200 mb-6">
            <FiBookOpen className="text-accent" size={20} />
            Education
          </h3>
          <div className="space-y-4 mb-10">
            {education.map((edu, i) => (
              <div key={i} className="glass-card p-5 rounded-xl">
                <p className="text-accent text-xs font-mono mb-1">
                  {edu.startYear} — {edu.endYear}
                </p>
                <h4 className="text-base font-semibold text-slate-100">
                  {edu.degree} in {edu.field}
                </h4>
                <p className="text-sm text-slate-400 mb-3">
                  {edu.institution}
                </p>
                {edu.highlights && (
                  <ul className="space-y-1.5">
                    {edu.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-xs text-slate-500"
                      >
                        <span className="mt-1 w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Certifications */}
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-200 mb-6">
            <FiAward className="text-accent" size={20} />
            Certifications &amp; Achievements
          </h3>
          <div className="space-y-3">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 glass-card rounded-xl"
              >
                <div>
                  <p className="text-sm font-medium text-slate-200">
                    {cert.name}
                  </p>
                  <p className="text-xs text-slate-500">{cert.issuer}</p>
                </div>
                {cert.year && (
                  <Badge variant="green">{cert.year}</Badge>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technical Skills */}
      <div>
        <h3 className="text-lg font-semibold text-slate-200 mb-6">
          Technical Skills
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {skillCategories.map((cat, i) => (
            <SkillColumn key={cat.name} category={cat} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

function TimelineItem({
  experience,
  index,
}: {
  experience: (typeof experiences)[0]
  index: number
}) {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      className={`relative pl-8 transition-all duration-500 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Dot */}
      <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-accent bg-primary z-10" />

      <p className="text-xs text-accent font-mono mb-1">
        {experience.startDate} — {experience.endDate}
        {experience.current && (
          <span className="ml-2 text-emerald-400">Present</span>
        )}
      </p>
      <h4 className="text-base font-semibold text-slate-100">
        {experience.title}
      </h4>
      <p className="text-sm text-slate-500 mb-2">{experience.organization}</p>
      <p className="text-sm text-slate-400 mb-3">{experience.description}</p>
      <ul className="space-y-1.5">
        {experience.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
            <span className="mt-1.5 w-1 h-1 rounded-full bg-accent flex-shrink-0" />
            {h}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SkillColumn({
  category,
  index,
}: {
  category: (typeof skillCategories)[0]
  index: number
}) {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
        {category.name}
      </p>
      <div className="space-y-2">
        {category.skills.map((skill) => (
          <p key={skill} className="text-sm text-slate-300">
            {skill}
          </p>
        ))}
      </div>
    </div>
  )
}
