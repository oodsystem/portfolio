'use client'

import SectionWrapper from '@/components/layout/SectionWrapper'
import { skillCategories } from '@/data/skills'
import { useInView } from '@/hooks/useInView'
import Image from 'next/image'
import {
  HiOutlineCode,
  HiOutlineDatabase,
  HiOutlineGlobeAlt,
  HiOutlineChip,
  HiOutlineCog,
} from 'react-icons/hi'

const iconMap: Record<string, React.ReactNode> = {
  blockchain: <HiOutlineGlobeAlt size={20} />,
  frontend: <HiOutlineCode size={20} />,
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
              <div className="w-full h-full rounded-full bg-white overflow-hidden">
                <Image
                  src="/headshot.png"
                  alt="MD Mahmood Rahman"
                  width={192}
                  height={192}
                  className="w-full h-full object-cover rounded-full"
                  priority
                />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-crimson-50 border-2 border-accent flex items-center justify-center">
              <span className="text-lg">🎓</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <p className="text-gray-700 text-lg leading-relaxed">
            I&apos;m a Computer Science &amp; Engineering student at{' '}
            <span className="text-gray-900 font-medium">BRAC University</span>{' '}
            with hands-on experience in{' '}
            <span className="text-accent font-medium">full-stack development</span>,{' '}
            <span className="text-accent font-medium">blockchain smart-contract engineering</span>,
            and global leadership. Recognised as a{' '}
            <span className="text-accent font-medium">Millennium Fellow (Class of 2025)</span>{' '}
            and <span className="text-accent font-medium">Campus Director</span>, currently
            serving on MCN&apos;s Global Admission Committee (2026).
          </p>
          <p className="text-gray-500 leading-relaxed">
            My work spans from building decentralised escrow DApps on Ethereum
            with Solidity smart contracts, to developing full-stack platforms
            with React, TypeScript, Node.js, and Socket.IO. I also have
            experience in machine learning with PyTorch and TensorFlow for
            medical image analysis.
          </p>
          <p className="text-gray-500 leading-relaxed">
            Currently seeking an internship or junior developer role to apply
            technical depth and collaborative leadership in a growth-oriented
            environment. I&apos;m passionate about bridging the gap between
            blockchain technology and real-world applications.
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
      className={`nft-card p-5 rounded-xl transition-all duration-500 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="text-accent">{iconMap[category.icon]}</div>
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider font-display">
          {category.name}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="text-xs text-gray-500 bg-crimson-50 px-2.5 py-1 rounded-md border border-crimson-100"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
