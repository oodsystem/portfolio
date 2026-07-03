interface TechBadgeProps {
  name: string
  category?: 'blockchain' | 'fullstack' | 'ai'
}

export default function TechBadge({ name }: TechBadgeProps) {
  const colorMap: Record<string, string> = {
    'Hyperledger Fabric': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'CouchDB': 'bg-green-500/10 text-green-400 border-green-500/20',
    'Node.js': 'bg-green-500/10 text-green-400 border-green-500/20',
    'Docker': 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    'Chaincode': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'REST API': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    'Solidity': 'bg-gray-500/10 text-gray-300 border-gray-500/20',
    'Truffle': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    'Ganache': 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    'Web3.js': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    'MetaMask': 'bg-orange-500/10 text-orange-300 border-orange-500/20',
    'Ethereum': 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
    'React': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    'React 19': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    'Socket.IO': 'bg-white/5 text-slate-300 border-slate-500/20',
    'WebRTC': 'bg-red-500/10 text-red-400 border-red-500/20',
    'MongoDB': 'bg-green-500/10 text-green-400 border-green-500/20',
    'Express.js': 'bg-slate-500/10 text-slate-300 border-slate-500/20',
    'AI Chatbot': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    'TypeScript': 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    'Vite': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    'Tailwind CSS': 'bg-teal-500/10 text-teal-400 border-teal-500/20',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${
        colorMap[name] || 'bg-slate-500/10 text-slate-400 border-slate-500/20'
      }`}
    >
      {name}
    </span>
  )
}
