export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  tech: string[]
  github?: string
  live?: string
  featured: boolean
  category: 'blockchain' | 'fullstack' | 'ai'
  highlights: string[]
}

export const projects: Project[] = [
  {
    id: 'blockchain-asset-mgmt',
    title: 'Blockchain IT Asset Management',
    subtitle: 'Enterprise-grade on-chain asset tracking',
    description:
      'A permissioned blockchain network for IT asset lifecycle management using Hyperledger Fabric, featuring CouchDB state database, REST APIs, and Docker-based deployment.',
    tech: ['Hyperledger Fabric', 'CouchDB', 'Node.js', 'Docker', 'Chaincode', 'REST API'],
    github: 'https://github.com/oodsystem/blockchain-it-asset-management',
    featured: true,
    category: 'blockchain',
    highlights: [
      'Multi-org peer architecture with CouchDB rich queries',
      'Smart contract chaincode for full asset lifecycle tracking',
      'Docker Compose orchestration for dev/test environments',
      'REST API layer for client application integration',
    ],
  },
  {
    id: 'humanitarian-aid-escrow',
    title: 'Humanitarian Aid Escrow DApp',
    subtitle: 'Decentralized aid fund management',
    description:
      'A fully on-chain Ethereum DApp implementing escrow smart contracts for transparent humanitarian aid distribution with MetaMask wallet integration. Built as part of CSE446 coursework.',
    tech: ['Solidity', 'Truffle', 'Ganache', 'Web3.js', 'MetaMask', 'Ethereum'],
    github: 'https://github.com/oodsystem/CSE446-project',
    featured: false,
    category: 'blockchain',
    highlights: [
      'Tri-party escrow model: donor, recipient, and NGO oversight',
      'Fully on-chain — zero off-chain dependencies for fund flow',
      'MetaMask wallet-based authentication and signing',
      'Truffle migration scripts for deterministic deployments',
    ],
  },
  {
    id: 'thesis-sync',
    title: 'Thesis-Sync',
    subtitle: 'Real-time thesis collaboration platform',
    description:
      'A collaborative platform for thesis writing with real-time editing, video calls, Kanban task management, and AI-powered chatbot assistance.',
    tech: ['React', 'Socket.IO', 'WebRTC', 'MongoDB', 'Express.js', 'AI Chatbot'],
    github: 'https://github.com/oodsystem/Thesis-Sync',
    featured: false,
    category: 'fullstack',
    highlights: [
      'Real-time collaborative editing via WebSocket connections',
      'Built-in video calling powered by WebRTC peer connections',
      'Kanban board for thesis milestone tracking',
      'AI chatbot integration for writing assistance',
    ],
  },
  {
    id: 'beejdalal',
    title: 'BeejDalal',
    subtitle: 'Agricultural marketplace platform',
    description:
      'A modern agricultural marketplace connecting farmers and buyers, built with React 19, TypeScript, and a Node.js/MongoDB backend.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/oodsystem/BeejDalal',
    featured: false,
    category: 'fullstack',
    highlights: [
      'End-to-end TypeScript for type safety across the stack',
      'Vite-powered blazing-fast builds and HMR',
      'Farmer/buyer marketplace with listings and search',
      'Built with latest React 19 patterns and hooks',
    ],
  },
]
