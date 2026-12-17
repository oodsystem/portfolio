import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export const SITE_CONFIG = {
  name: 'Saiyed Mubasshir Mahmood',
  title: 'Blockchain & Full-Stack Developer',
  description:
    'Portfolio of Saiyed Mubasshir Mahmood — B.Sc. CSE at BRAC University, Millennium Fellow, MCN Global Admission Committee Member, blockchain smart-contract engineer.',
  email: 'saimum57@proton.me',
  universityEmail: 'saiyed.mubasshir.mahmood@g.bracu.ac.bd',
  phone: '+880 1705-075847',
  github: 'https://github.com/oodsystem',
  linkedin: 'https://linkedin.com/in/mubasshirm',
  university: 'BRAC University',
  ethGlobal: 'Millennium Fellow & Campus Director',
  location: 'Banasree, Dhaka, Bangladesh',
} as const
