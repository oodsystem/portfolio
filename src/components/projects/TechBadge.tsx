interface TechBadgeProps {
  name: string
  category?: 'blockchain' | 'fullstack' | 'ai'
}

export default function TechBadge({ name }: TechBadgeProps) {
  const colorMap: Record<string, string> = {
    'React': 'bg-sky-50 text-sky-600 border-sky-200',
    'React 18': 'bg-sky-50 text-sky-600 border-sky-200',
    'Next.js': 'bg-gray-50 text-gray-700 border-gray-200',
    'Node.js': 'bg-green-50 text-green-600 border-green-200',
    'Socket.IO': 'bg-gray-50 text-gray-600 border-gray-200',
    'Redis': 'bg-red-50 text-red-600 border-red-200',
    'AWS': 'bg-orange-50 text-orange-600 border-orange-200',
    'Microservices': 'bg-purple-50 text-purple-600 border-purple-200',
    'TensorFlow.js': 'bg-orange-50 text-orange-600 border-orange-200',
    'NLP': 'bg-violet-50 text-violet-600 border-violet-200',
    'Python': 'bg-yellow-50 text-yellow-600 border-yellow-200',
    'HIPAA': 'bg-emerald-50 text-emerald-600 border-emerald-200',
    'PostgreSQL': 'bg-blue-50 text-blue-600 border-blue-200',
    'WebSockets': 'bg-sky-50 text-sky-600 border-sky-200',
    'Docker': 'bg-sky-50 text-sky-600 border-sky-200',
    'CI/CD': 'bg-green-50 text-green-600 border-green-200',
    'REST APIs': 'bg-purple-50 text-purple-600 border-purple-200',
    'MongoDB': 'bg-green-50 text-green-600 border-green-200',
    'TypeScript': 'bg-blue-50 text-blue-600 border-blue-200',
    'Tailwind CSS': 'bg-teal-50 text-teal-600 border-teal-200',
    'HTML/CSS/JS': 'bg-orange-50 text-orange-600 border-orange-200',
    'Solidity': 'bg-gray-50 text-gray-700 border-gray-200',
    'Truffle': 'bg-orange-50 text-orange-600 border-orange-200',
    'Ganache': 'bg-teal-50 text-teal-600 border-teal-200',
    'Web3.js': 'bg-indigo-50 text-indigo-600 border-indigo-200',
    'MetaMask': 'bg-orange-50 text-orange-600 border-orange-200',
    'Scikit-learn': 'bg-blue-50 text-blue-600 border-blue-200',
    'Hyperledger Fabric': 'bg-blue-50 text-blue-600 border-blue-200',
    'Express.js': 'bg-gray-50 text-gray-600 border-gray-200',
    'Fabric CA': 'bg-indigo-50 text-indigo-600 border-indigo-200',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${
        colorMap[name] || 'bg-gray-50 text-gray-600 border-gray-200'
      }`}
    >
      {name}
    </span>
  )
}
