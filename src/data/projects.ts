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
    subtitle: 'Hyperledger Fabric university asset system',
    description:
      'A blockchain-based University IT Asset Management System built using Hyperledger Fabric, Node.js, and JavaScript. Provides a secure and transparent platform for managing university IT assets through a distributed ledger system with REST API backend, CouchDB state database, and Docker-based network deployment.',
    tech: ['Hyperledger Fabric', 'Node.js', 'Express.js', 'CouchDB', 'Docker', 'JavaScript'],
    github: 'https://github.com/oodsystem/blockchain-it-asset-management',
    featured: true,
    category: 'blockchain',
    highlights: [
      'Hyperledger Fabric multi-org network with CouchDB state database',
      'REST API backend with Node.js/Express for asset CRUD operations',
      'Smart contract chaincode for full asset lifecycle management',
      'Docker Compose orchestration for dev/test network deployment',
      'Role-based network structure with Fabric CA integration',
    ],
  },
  {
    id: 'humanitarian-aid-escrow',
    title: 'Humanitarian Aid Escrow DApp',
    subtitle: 'Decentralised escrow on Ethereum',
    description:
      'A decentralised escrow platform for humanitarian aid missions on Ethereum blockchain with role-based smart contracts supporting donors, agencies, and UN arbiters.',
    tech: ['Solidity', 'Truffle', 'Ganache', 'Web3.js', 'MetaMask', 'HTML/CSS/JS'],
    github: 'https://github.com/oodsystem',
    featured: true,
    category: 'blockchain',
    highlights: [
      'Role-based smart contracts for donors, agencies, and UN arbiters',
      'Real-time event-driven UI updates using Ethereum events',
      'Fully decentralised on Ethereum with MetaMask integration',
    ],
  },
  {
    id: 'breast-ultrasound-detection',
    title: 'Breast Ultrasound Image Detection',
    subtitle: 'Multi-task U-Net for lesion analysis',
    description:
      'Built a multi-task U-Net for lesion segmentation and classification achieving 86.36% accuracy and 0.73 Dice score, benchmarked against EfficientNetB0 + classical ML models.',
    tech: ['PyTorch', 'TensorFlow', 'Python'],
    github: 'https://github.com/oodsystem',
    featured: false,
    category: 'ai',
    highlights: [
      '86.36% accuracy and 0.73 Dice score on 780 images',
      'Multi-task U-Net for segmentation + classification',
      'Benchmarked against EfficientNetB0 + classical ML models',
      'Class imbalance handled via augmentation',
    ],
  },
  {
    id: 'beejdalal',
    title: 'BeejDalal',
    subtitle: 'Agricultural marketplace platform',
    description:
      'Full-stack agricultural marketplace connecting farmers and buyers through bidding with JWT authentication, notifications, analytics dashboard, and dispute handling.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/oodsystem',
    featured: false,
    category: 'fullstack',
    highlights: [
      'Farmer-buyer marketplace with bidding system',
      'JWT authentication and notification system',
      'Analytics dashboard and dispute handling',
    ],
  },
  {
    id: 'thesis-sync',
    title: 'Thesis Sync',
    subtitle: 'Collaborative thesis platform',
    description:
      'End-to-end collaborative thesis management platform with real-time messaging, Kanban boards, file sharing, and video calling.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'Tailwind CSS'],
    github: 'https://github.com/oodsystem',
    featured: false,
    category: 'fullstack',
    highlights: [
      'Real-time messaging via Socket.IO',
      'Kanban boards for thesis milestone tracking',
      'Built-in video calling and file sharing',
    ],
  },
  {
    id: 'movie-rating-prediction',
    title: 'Multiclass Movie Rating Prediction',
    subtitle: 'ML pipeline with 5 models',
    description:
      'Implemented 5 ML models including KNN, Decision Tree, and Neural Network with full ML pipeline, IQR-based outlier handling, and K-Means clustering with PCA visualization.',
    tech: ['Scikit-learn', 'TensorFlow', 'Python'],
    github: 'https://github.com/oodsystem',
    featured: false,
    category: 'ai',
    highlights: [
      '5 ML models: KNN, Decision Tree, Neural Network, and more',
      'Full ML pipeline with preprocessing, encoding, scaling',
      'IQR-based outlier handling and missing value imputation',
      'K-Means clustering with PCA visualization',
    ],
  },
]
