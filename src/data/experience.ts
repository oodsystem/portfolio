export interface Experience {
  title: string
  organization: string
  type: 'work' | 'volunteer' | 'leadership'
  startDate: string
  endDate: string
  current?: boolean
  description: string
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    title: 'Global Admission Committee Member',
    organization: 'Millennium Campus Network',
    type: 'leadership',
    startDate: '2026',
    endDate: 'Present',
    current: true,
    description:
      'Reviewed and evaluated international fellowship applications for MCN Class of 2026.',
    highlights: [
      'Reviewed and evaluated international fellowship applications for MCN Class of 2026',
    ],
  },
  {
    title: 'Millennium Fellow & Campus Director',
    organization: 'Millennium Campus Network',
    type: 'leadership',
    startDate: '2025',
    endDate: 'Present',
    current: true,
    description:
      'Selected as Millennium Fellow and Campus Director for BRAC University, leading campus-level social impact initiatives aligned with the UN Sustainable Development Goals.',
    highlights: [
      'Selected as Millennium Fellow and Campus Director for BRAC University',
      'Led campus-level social impact initiatives aligned with the UN SDGs',
    ],
  },
  {
    title: 'Treasurer',
    organization: 'IEEE AESS BRACU SB Chapter',
    type: 'leadership',
    startDate: '2024',
    endDate: 'Present',
    current: true,
    description:
      'Managed chapter budgeting, expenditure tracking, and financial reporting.',
    highlights: [
      'Managed chapter budgeting, expenditure tracking, and financial reporting',
    ],
  },
  {
    title: 'Member',
    organization: 'IEEE BRACU Student Branch',
    type: 'leadership',
    startDate: '2022',
    endDate: 'Present',
    current: true,
    description:
      'Participated in technical workshops, seminars, and IEEE events.',
    highlights: [
      'Participated in technical workshops, seminars, and IEEE events',
    ],
  },
  {
    title: 'Executive',
    organization: 'BRAC University Leadership Development Forum',
    type: 'leadership',
    startDate: '2022',
    endDate: '2024',
    description:
      'Facilitated leadership development programmes and student engagement workshops.',
    highlights: [
      'Facilitated leadership development programmes and student engagement workshops',
    ],
  },
  {
    title: 'Member, Event Management',
    organization: 'Robotics Club of BRAC University',
    type: 'leadership',
    startDate: '2022',
    endDate: 'Present',
    current: true,
    description:
      'Coordinated logistics for robotics competitions and university-level events.',
    highlights: [
      'Coordinated logistics for robotics competitions and university-level events',
    ],
  },
  {
    title: 'Duke of Edinburgh\'s Award – Bronze Recipient',
    organization: 'International Award Programme',
    type: 'leadership',
    startDate: '2023',
    endDate: '2023',
    description:
      'Completed all Bronze Award sections including community service and expedition.',
    highlights: [
      'Completed all Bronze Award sections including community service and expedition',
    ],
  },
  {
    title: 'Accelerator',
    organization: 'Jagannath University IT Society',
    type: 'volunteer',
    startDate: '2020',
    endDate: '2021',
    description:
      'Supported IT events, workshops, and student engagement activities.',
    highlights: [
      'Supported IT events, workshops, and student engagement activities',
    ],
  },
]
