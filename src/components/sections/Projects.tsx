import SectionWrapper from '@/components/layout/SectionWrapper'
import { projects } from '@/data/projects'
import ProjectCard from '@/components/projects/ProjectCard'

export default function Projects() {
  return (
    <SectionWrapper
      id="projects"
      subtitle="Portfolio"
      title="Featured Projects"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  )
}
