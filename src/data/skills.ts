export interface SkillCategory {
  name: string
  icon: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Blockchain / Web3',
    icon: 'blockchain',
    skills: ['Hyperledger Fabric', 'Solidity', 'Ethereum', 'Truffle', 'Ganache', 'Web3.js', 'MetaMask'],
  },
  {
    name: 'Frontend',
    icon: 'frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite', 'React 19'],
  },
  {
    name: 'Backend',
    icon: 'backend',
    skills: ['Node.js', 'Express.js', 'Socket.IO', 'REST APIs'],
  },
  {
    name: 'Databases',
    icon: 'database',
    skills: ['MongoDB', 'CouchDB'],
  },
  {
    name: 'AI / ML',
    icon: 'ai',
    skills: ['PyTorch', 'scikit-learn'],
  },
  {
    name: 'DevOps & Tools',
    icon: 'devops',
    skills: ['Docker', 'Git', 'Linux', 'VS Code'],
  },
]
