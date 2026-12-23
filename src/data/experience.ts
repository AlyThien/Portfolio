export type Job = {
  title: string;
  organization: string;
  period: string;
  summary: string;
  contributions: string[];
  stack: string[];
};

export const jobs: Job[] = [
  {
    title: 'Head of the Admissions Consulting Team',
    organization: 'University of Information Technology, VNU-HCM',
    period: 'October 2023 to present',
    summary: 'The team meets high-school students and their parents at admission events and helps them choose a programme.',
    contributions: [
      'Advised hundreds of students and parents on admission routes and study programmes, in plain language',
      'Assigned and briefed team members so every advisor gave the same information',
      'Answered questions in front of large audiences',
    ],
    stack: [],
  },
  {
    title: 'Student Mentor',
    organization: 'University of Information Technology, VNU-HCM',
    period: '2023 to present',
    summary: 'Support for first-year students.',
    contributions: ['Answer questions about the curriculum, share study methods and help students plan their studies'],
    stack: [],
  },
  {
    title: 'Copywriter',
    organization: 'Freelance',
    period: '2022 to 2023',
    summary: 'Client work, written to a brief.',
    contributions: ['Wrote clear, concise content for each client'],
    stack: [],
  },
];

export const education = {
  school: 'University of Information Technology',
  parent: 'Vietnam National University Ho Chi Minh City',
  degree: 'Bachelor of Information Technology',
  period: '2023 to 2027 (expected)',
  achievements: [
    'GPA 8.32 out of 10 (Very Good).',
    'Also taking the GCI World data science programme online since September 2026, with an in-class competition on credit-risk prediction.',
  ],
  coursework: [
    { name: 'Database', href: 'https://github.com/AlyThien/IT004_UIT_Database' },
    { name: 'Information management', href: 'https://github.com/AlyThien/IE103_UIT_Information-Management' },
    { name: 'Internet and web technology', href: 'https://github.com/AlyThien/IE104_Internet-and-Web-technology' },
    { name: 'User interface design', href: 'https://github.com/AlyThien/IE106_UIT_UserInterfaceDesign' },
    { name: 'Java technology', href: 'https://github.com/AlyThien/IE303_UIT_Java-Technology' },
    { name: 'Health information systems', href: 'https://github.com/AlyThien/IS349_UIT_Health-Information-Systems' },
  ],
};

/** Leave date or href out when there is none to show. */
export type Certification = { name: string; issuer: string; date?: string; href?: string };

export const certifications: Certification[] = [
  { name: 'JLPT N3', issuer: 'Japanese-Language Proficiency Test' },
  { name: 'IELTS 6.0 (B2)', issuer: 'International English Language Testing System', date: '2023' },
];
