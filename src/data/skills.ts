export interface SkillCategory {
  name: string
  icon: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    icon: 'frontend',
    skills: ['JavaScript', 'TypeScript', 'Solidity', 'Python', 'C#', 'C++', 'Dart'],
  },
  {
    name: 'Frameworks',
    icon: 'blockchain',
    skills: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Socket.IO'],
  },
  {
    name: 'Blockchain',
    icon: 'ai',
    skills: ['Solidity', 'Smart Contracts', 'Truffle', 'Ganache', 'Web3.js', 'MetaMask'],
  },
  {
    name: 'Database & Tools',
    icon: 'database',
    skills: ['MongoDB', 'Git', 'GitHub', 'Mongoose', 'JWT', 'Postman'],
  },
  {
    name: 'Soft Skills',
    icon: 'devops',
    skills: ['Leadership', 'Communication', 'Problem Solving', 'Project Management'],
  },
]
