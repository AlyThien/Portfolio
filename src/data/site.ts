/** Everything personal lives in src/data. Text in [CAPITALS] is a placeholder: replace it with your own. */
export const site = {
  name: 'Lê Trần Đức Thiện',
  shortName: 'Đức Thiện',
  handle: 'AlyThien',
  title: 'Business and product analyst',
  headline: 'I find out what people need, then turn it into a product a team can build.',
  description:
    'Lê Trần Đức Thiện is a final-year information technology student at UIT, Ho Chi Minh City, and first author of a paper accepted at KSE 2026. He works on business analysis, product and delivery: user research, requirements, prototypes and team plans, with the technical skills to follow them through.',
  location: 'Ho Chi Minh City, Vietnam',
  /** For example 'Open to internships from March'. Leave null to hide it. */
  availability: 'Open to internship and fresher roles in business analysis, product ownership and project management' as string | null,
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
  { id: 'approach', label: 'Approach' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export const about = {
  statement:
    'I study information technology at UIT in Ho Chi Minh City, and I like the part before the code: asking what people need, and writing it down so a team can build it. I can read the code and the data too, so the plan stays close to what is possible.',
  notes: [
    {
      title: 'Where I come from',
      body: 'The Faculty of Information Science and Engineering at the University of Information Technology, part of Vietnam National University Ho Chi Minh City. I have led its admissions consulting team since 2023, explaining technical programmes to students and parents in plain language.',
    },
    {
      title: 'What holds my attention',
      body: 'The gap between what people ask for and what they need. I look for it in surveys, in user journeys and in messy data.',
    },
    {
      title: 'Where I am heading',
      body: 'A first role as a business analyst, product owner or project manager. I am also interested in bridge engineering (BrSE), the role that connects Japanese clients with Vietnamese development teams, and I hold JLPT N3.',
    },
    {
      title: 'What you can expect from me',
      body: 'Honest status. My dataset splits annotator agreement into two scores instead of quoting one. My furniture store tracks 17 requirements and lists the product filter at 0% done, because it was.',
    },
  ],
};

export const beyond = [
  { title: 'Singing', body: 'J-pop and V-pop mostly, with some US and UK songs in the mix.' },
  { title: 'Games', body: 'The first hobby on my GitHub profile.' },
  { title: 'Manga and anime', body: 'Shounen and horror are the shelves I go back to.' },
  { title: 'Communities', body: 'The Faculty Student Union at UIT, since 2023.' },
];
