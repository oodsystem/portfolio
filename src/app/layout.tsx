import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/ui/ScrollToTop'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Saiyed Mubasshir Mahmood | Blockchain & Full-Stack Developer',
  description:
    'Portfolio of Saiyed Mubasshir Mahmood — Blockchain & Full-Stack Developer at BRAC University, ETH Global attendee.',
  keywords: [
    'blockchain developer',
    'full-stack developer',
    'ethereum',
    'hyperledger',
    'solidity',
    'react developer',
    'BRAC University',
  ],
  openGraph: {
    title: 'Saiyed Mubasshir Mahmood | Blockchain & Full-Stack Developer',
    description:
      'Blockchain & Full-Stack Developer building decentralized applications and full-stack platforms.',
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
    <html lang="en" className={inter.variable + ' ' + jetbrains.variable}>
      <body className="bg-primary text-slate-100 font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
