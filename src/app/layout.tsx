import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono, Orbitron } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/ui/ScrollToTop'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' })

export const metadata: Metadata = {
  title: 'Saiyed Mubasshir Mahmood | Blockchain & Full-Stack Developer',
  description:
    'Portfolio of Saiyed Mubasshir Mahmood — B.Sc. CSE at BRAC University, Millennium Fellow, MCN Global Admission Committee Member, blockchain smart-contract engineer.',
  keywords: [
    'blockchain developer',
    'full-stack developer',
    'solidity',
    'smart contracts',
    'ethereum',
    'react',
    'BRAC University',
    'millennium fellow',
    'MCN',
  ],
  openGraph: {
    title: 'Saiyed Mubasshir Mahmood | Blockchain & Full-Stack Developer',
    description:
      'Blockchain & Full-Stack Developer building decentralised applications and full-stack platforms. Millennium Fellow at BRAC University.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrains.variable} ${orbitron.variable}`}>
      <body className="bg-white text-gray-900 font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
