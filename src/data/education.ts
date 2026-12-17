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
    degree: 'B.Sc. in Computer Science & Engineering',
    field: 'Computer Science',
    startYear: '2022',
    endYear: 'Present',
    highlights: [
      '13th Semester, Running',
    ],
  },
  {
    institution: 'Dhaka College',
    degree: 'Higher Secondary Certificate (H.S.C)',
    field: 'Science',
    startYear: '2019',
    endYear: '2019',
    highlights: [
      'GPA: 5.00 / 5.00',
    ],
  },
  {
    institution: 'Ideal School and College',
    degree: 'Secondary School Certificate (S.S.C)',
    field: 'Science',
    startYear: '2017',
    endYear: '2017',
    highlights: [
      'GPA: 5.00 / 5.00',
    ],
  },
]

export const certifications: Certification[] = [
  {
    name: 'Global Admission Committee Acknowledgement',
    issuer: 'Millennium Campus Network',
    year: '2026',
  },
  {
    name: 'Millennium Fellowship Certificate',
    issuer: 'Millennium Campus Network',
    year: '2025',
  },
  {
    name: 'Duke of Edinburgh\'s Award – Bronze',
    issuer: 'International Award Programme',
    year: '2023',
  },
]
