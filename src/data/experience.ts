export interface Experience {
  title: string
  organization: string
  type: 'work' | 'volunteer' | 'project'
  startDate: string
  endDate: string
  current?: boolean
  description: string
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    title: 'Blockchain Developer',
    organization: 'Academic & Research Projects',
    type: 'project',
    startDate: '2024',
    endDate: 'Present',
    current: true,
    description:
      'Designing and developing blockchain-based solutions for enterprise asset management and humanitarian aid distribution.',
    highlights: [
      'Built a full Hyperledger Fabric network for IT asset lifecycle management',
      'Developed Solidity escrow smart contracts for on-chain humanitarian aid distribution',
      'Implemented Docker-based deployment pipelines for blockchain networks',
    ],
  },
  {
    title: 'Full-Stack Developer',
    organization: 'Freelance & Academic',
    type: 'work',
    startDate: '2023',
    endDate: 'Present',
    current: true,
    description:
      'Building end-to-end web applications with modern React, Node.js, and real-time technologies.',
    highlights: [
      'Developed Thesis-Sync with real-time collaboration, video calling, and AI chatbot',
      'Built BeejDalal agricultural marketplace with React 19 and TypeScript',
      'Implemented Socket.IO-powered real-time features and WebRTC video calls',
    ],
  },
  {
    title: 'Research Assistant',
    organization: 'BRAC University',
    type: 'volunteer',
    startDate: '2023',
    endDate: '2024',
    description:
      'Assisting faculty with research in blockchain technology and software engineering.',
    highlights: [
      'Contributed to academic papers on distributed ledger technology',
      'Mentored junior students in blockchain development fundamentals',
    ],
  },
]
