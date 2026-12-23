/** Everything personal lives in src/data. Text in [CAPITALS] is a placeholder: replace it with your own. */
export const site = {
  name: 'Lê Trần Đức Thiện',
  shortName: 'Đức Thiện',
  handle: 'AlyThien',
  title: 'AI and web developer',
  headline: 'I build AI that reads Vietnamese, and web apps people can use.',
  description:
    'Lê Trần Đức Thiện is a final-year information technology student at UIT, Ho Chi Minh City, and first author of a paper accepted at KSE 2026. He builds Vietnamese language datasets, machine learning tools and web apps.',
  location: 'Ho Chi Minh City, Vietnam',
  /** For example 'Open to internships from March'. Leave null to hide it. */
  availability: 'Open to internship and fresher roles' as string | null,
  email: 'letranducthien@gmail.com',
  github: 'https://github.com/AlyThien',
  linkedin: 'https://www.linkedin.com/in/aly-thiện-a6933729b',
  /** Put a PDF in /public and set for example '/cv.pdf'. While null, the résumé buttons open /resume, which prints to PDF. */
  resumeFile: null as string | null,
  /** Set to false before going live to hide everything that still contains a [PLACEHOLDER]. */
  showPlaceholders: true,
};

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export const about = {
  statement:
    'I study information technology at UIT in Ho Chi Minh City. Half of my work teaches models to read Vietnamese the way people really write it. The other half is the web apps those people touch. In both, I publish the weak numbers next to the good ones.',
  notes: [
    {
      title: 'Where I come from',
      body: 'The Faculty of Information Science and Engineering at the University of Information Technology, part of Vietnam National University Ho Chi Minh City. I introduce myself as a JP–VN programmer, and my GitHub profile greets you in both English and Japanese.',
    },
    {
      title: 'What holds my attention',
      body: 'Language models for Vietnamese, the messy work of labelling data well, and interfaces that explain themselves without a manual.',
    },
    {
      title: 'Where I am heading',
      body: 'A first role in data and AI, software or business analysis. I am also interested in bridge engineering (BrSE), the role that connects Japanese clients with Vietnamese development teams, and I hold JLPT N3.',
    },
    {
      title: 'What you can expect from me',
      body: 'Honest status. My dataset splits annotator agreement into two scores instead of quoting one. My furniture store README lists the product filter at 0% done, because it was.',
    },
  ],
};

export const beyond = [
  { title: 'Singing', body: 'J-pop and V-pop mostly, with some US and UK songs in the mix.' },
  { title: 'Games', body: 'The first hobby on my GitHub profile.' },
  { title: 'Manga and anime', body: 'Shounen and horror are the shelves I go back to.' },
  { title: 'Communities', body: 'The Faculty Student Union at UIT, since 2023.' },
];
