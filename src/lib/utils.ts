import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export const SITE_CONFIG = {
  name: 'Saiyed Mubasshir Mahmood',
  title: 'Blockchain & Full-Stack Developer',
  description:
    'Portfolio of Saiyed Mubasshir Mahmood — Blockchain & Full-Stack Developer at BRAC University, ETH Global attendee.',
  email: 'saimum57@proton.me',
  github: 'https://github.com/oodsystem',
  linkedin: 'https://linkedin.com/in/saiyed-mubasshir',
  university: 'BRAC University',
  ethGlobal: 'ETH Global Attendee',
} as const
