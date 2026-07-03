export interface Education {
  institution: string
  degree: string
  field: string
  startYear: string
  endYear: string
  highlights?: string[]
}

export interface Certification {
  name: string
  issuer: string
  year?: string
}

export const education: Education[] = [
  {
    institution: 'BRAC University',
    degree: 'Bachelor of Science',
    field: 'Computer Science & Engineering',
    startYear: '2021',
    endYear: '2025',
    highlights: [
      'Thesis on blockchain-based systems',
      'Relevant coursework: Blockchain Technology, Software Engineering, Database Systems',
    ],
  },
]

export const certifications: Certification[] = [
  {
    name: 'ETH Global Attendee',
    issuer: 'ETH Global',
    year: '2024',
  },
  {
    name: 'Blockchain Specialization',
    issuer: 'University at Buffalo (Coursera)',
  },
  {
    name: 'Full-Stack Web Development',
    issuer: 'Self-directed & Academic Projects',
  },
]
