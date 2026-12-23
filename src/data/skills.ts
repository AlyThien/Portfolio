import {
  siCplusplus, siCss, siDotnet, siExpress, siFastapi, siFigma, siGit, siHtml5, siJavascript, siKeras, siMysql,
  siNodedotjs, siOpencv, siOpenjdk, siPandas, siPython, siRaspberrypi, siReact, siSqlite, siTailwindcss, siTensorflow,
  siVercel,
} from 'simple-icons';

/** `projects` lists slugs from projects.ts. `note` explains skills that have no project page yet. */
export type Skill = { name: string; icon?: string; projects?: string[]; note?: string };
export type SkillGroup = { name: string; skills: Skill[] };

const PROFILE = 'Listed on my GitHub profile. No public project yet.';

export const skillGroups: SkillGroup[] = [
  {
    name: 'Discovery and analysis',
    skills: [
      { name: 'User surveys', projects: ['lyra'] },
      { name: 'Competitor review', projects: ['lyra'] },
      { name: 'Personas and user journeys', projects: ['lyra'] },
      { name: 'Stakeholder interviews', note: 'Gathered requirements for the Saigon Co.op proposal in my IT Infrastructure course.' },
      { name: 'As-Is and To-Be analysis', note: 'Compared current and target systems in the Saigon Co.op proposal. Graded 9.5 out of 10.' },
    ],
  },
  {
    name: 'Requirements',
    skills: [
      { name: 'User stories', projects: ['lyra', 'haguchi-furniture'] },
      { name: 'SRS and BRD', note: 'Wrote the complete SRS for a patient management system in my Software Analysis and Design course. Graded 9.0 out of 10.' },
      { name: 'Use cases, activity diagrams, ERD', note: 'Modelled the full scope of the same patient management system.' },
    ],
  },
  {
    name: 'Product and delivery',
    skills: [
      { name: 'Prototyping in Figma', icon: siFigma.path, projects: ['lyra', 'danang-for-less'] },
      { name: 'Backlog and sprint planning', note: 'Planned sprints and tracked the backlog in Jira for the patient management system.' },
      { name: 'Cost-benefit and roadmaps', note: 'Part of the Saigon Co.op proposal: costs against benefits, then a rollout in phases.' },
      { name: 'Team lead', projects: ['haguchi-furniture', 'deface-detector'] },
      { name: 'Jira, Confluence and Trello', note: 'Jira for the patient management system, Trello for the furniture store team.' },
    ],
  },
  {
    name: 'Programming languages',
    skills: [
      { name: 'Python', icon: siPython.path, projects: ['vimovieabsa', 'deface-detector'] },
      { name: 'JavaScript', icon: siJavascript.path, projects: ['danang-for-less', 'haguchi-furniture', 'medical-web'] },
      { name: 'Java', icon: siOpenjdk.path, note: 'A desktop student manager with Swing and JDBC, in my Java coursework repository.' },
      { name: 'C++', icon: siCplusplus.path, note: PROFILE },
    ],
  },
  {
    name: 'Frontend development',
    skills: [
      { name: 'HTML', icon: siHtml5.path, projects: ['danang-for-less', 'haguchi-furniture', 'medical-web'] },
      { name: 'CSS', icon: siCss.path, projects: ['haguchi-furniture', 'danang-for-less'] },
      { name: 'Tailwind CSS', icon: siTailwindcss.path, projects: ['danang-for-less', 'deface-detector'] },
      { name: 'React', icon: siReact.path, note: 'What I am learning now. This site runs on it.' },
    ],
  },
  {
    name: 'Backend development',
    skills: [
      { name: 'Node.js', icon: siNodedotjs.path, projects: ['medical-web'] },
      { name: 'Express', icon: siExpress.path, projects: ['medical-web'] },
      { name: 'FastAPI', icon: siFastapi.path, projects: ['deface-detector'] },
      { name: '.NET', icon: siDotnet.path, note: PROFILE },
    ],
  },
  {
    name: 'AI and machine learning',
    skills: [
      { name: 'TensorFlow', icon: siTensorflow.path, projects: ['deface-detector'] },
      { name: 'Keras', icon: siKeras.path, projects: ['deface-detector'] },
      { name: 'PhoBERT', projects: ['vimovieabsa'] },
      { name: 'pandas', icon: siPandas.path, projects: ['vimovieabsa'] },
      { name: 'OpenCV', icon: siOpencv.path, note: PROFILE },
    ],
  },
  {
    name: 'LLM engineering',
    skills: [
      { name: 'Few-shot prompting', projects: ['vimovieabsa'] },
      { name: 'LLM-assisted labelling', projects: ['vimovieabsa'] },
      { name: 'Confidence filtering', projects: ['vimovieabsa'] },
      { name: 'Human verification', projects: ['vimovieabsa'] },
    ],
  },
  {
    name: 'Databases',
    skills: [
      { name: 'SQL Server', projects: ['medical-web'] },
      { name: 'MySQL', icon: siMysql.path, note: PROFILE },
      { name: 'SQLite', icon: siSqlite.path, note: PROFILE },
    ],
  },
  {
    name: 'DevOps and tools',
    skills: [
      { name: 'Git and GitHub', icon: siGit.path, projects: ['haguchi-furniture', 'danang-for-less'] },
      { name: 'Vercel', icon: siVercel.path, projects: ['danang-for-less'] },
    ],
  },
  {
    name: 'Other technical skills',
    skills: [
      { name: 'Web scraping', projects: ['deface-detector'] },
      { name: 'Localisation', projects: ['danang-for-less', 'haguchi-furniture'] },
      { name: 'Raspberry Pi', icon: siRaspberrypi.path, note: PROFILE },
    ],
  },
];
