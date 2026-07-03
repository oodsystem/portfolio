'use client'

import SectionWrapper from '@/components/layout/SectionWrapper'
import { skillCategories } from '@/data/skills'
import { useInView } from '@/hooks/useInView'
import {
  HiOutlineCode,
  HiOutlineDatabase,
  HiOutlineGlobeAlt,
  HiOutlineChip,
  HiOutlineCog,
  HiOutlineServer,
} from 'react-icons/hi'

const iconMap: Record<string, React.ReactNode> = {
  blockchain: <HiOutlineGlobeAlt size={20} />,
  frontend: <HiOutlineCode size={20} />,
  backend: <HiOutlineServer size={20} />,
  database: <HiOutlineDatabase size={20} />,
  ai: <HiOutlineChip size={20} />,
  devops: <HiOutlineCog size={20} />,
}

export default function About() {
  return (
    <SectionWrapper
      id="about"
      subtitle="About Me"
      title="Building the Future, One Block at a Time"
    >
      {/* Bio */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
        <div className="lg:col-span-1 flex justify-center">
          <div className="relative">
            <div className="w-48 h-48 rounded-full bg-gradient-accent p-[2px]">
              <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center">
                <span className="text-5xl font-bold text-gradient">SM</span>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
              <span className="text-lg">🎓</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <p className="text-slate-300 text-lg leading-relaxed">
            I&apos;m a Computer Science graduate from{' '}
            <span className="text-white font-medium">BRAC University</span>{' '}
            with a deep passion for blockchain technology and full-stack
            development. As an{' '}
            <span className="text-accent font-medium">ETH Global attendee</span>,
            I&apos;ve had the opportunity to immerse myself in the Web3 ecosystem
            and contribute to cutting-edge decentralized solutions.
          </p>
          <p className="text-slate-400 leading-relaxed">
            My work spans from building permissioned blockchain networks with
            Hyperledger Fabric to developing fully on-chain Ethereum DApps with
            Solidity. I also specialize in real-time collaboration platforms and
            modern web applications using React, TypeScript, and Node.js.
          </p>
          <p className="text-slate-400 leading-relaxed">
            Currently exploring the intersection of blockchain and AI, I&apos;m
            always looking for opportunities to build impactful, scalable
            solutions that bridge the gap between decentralized technology and
            real-world applications.
          </p>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillCategories.map((category, i) => (
          <SkillCard key={category.name} category={category} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}

function SkillCard({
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
      className={`glass-card p-5 rounded-xl glow-hover transition-all duration-500 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="text-accent">{iconMap[category.icon]}</div>
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
          {category.name}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="text-xs text-slate-400 bg-tertiary px-2.5 py-1 rounded-md"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
