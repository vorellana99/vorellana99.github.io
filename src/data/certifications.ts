export type Certification = {
  name: string
  issuer: string
  /** Year or "Mon YYYY". */
  date: string
  /** Verification / credential URL. Optional. */
  link?: string
}

// PLACEHOLDER DATA — replace with your real certifications.
export const certifications: Certification[] = [
  {
    name: 'Deep Learning Specialization',
    issuer: 'DeepLearning.AI',
    date: '2023',
    link: '#',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2023',
    link: '#',
  },
  {
    name: 'Machine Learning',
    issuer: 'Stanford Online',
    date: '2022',
    link: '#',
  },
  {
    name: 'Meta Front-End Developer',
    issuer: 'Meta',
    date: '2022',
    link: '#',
  },
]
