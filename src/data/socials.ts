import { SITE_CONFIG } from '@/lib/utils'

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: SITE_CONFIG.github, icon: 'github' },
  { name: 'LinkedIn', url: SITE_CONFIG.linkedin, icon: 'linkedin' },
  { name: 'Email', url: `mailto:${SITE_CONFIG.email}`, icon: 'email' },
]
