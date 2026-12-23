/** How I work, in order. Every step names the project that proves it. `href` can point at a case study or a section. */
export const approach = [
  {
    step: 'Ask',
    roles: 'Business analyst, product owner',
    body: 'Find the real problem before naming a feature. Surveys, stakeholder interviews, competitor reviews, personas and a map of how things work today.',
    proof: 'Lyra: a survey with 92 responses and a review of three competitors',
    href: '/projects/lyra',
  },
  {
    step: 'Define',
    roles: 'Business analyst',
    body: 'Write it down so nobody has to guess. SRS and BRD, user stories, use cases, activity diagrams and an ERD.',
    proof: 'Patient management system: the complete SRS, graded 9.0 out of 10',
    href: '#casework',
  },
  {
    step: 'Decide',
    roles: 'Product owner, project manager',
    body: 'Compare the options in the open. As-Is against To-Be, cost against benefit, and a roadmap in phases.',
    proof: 'Saigon Co.op proposal: led the team, graded 9.5 out of 10',
    href: '#casework',
  },
  {
    step: 'Deliver',
    roles: 'Project manager, product owner',
    body: 'Keep one list everyone can see. Backlog, sprints, clear owners, and a status for each requirement that says 0% when it is 0%.',
    proof: 'Haguchi Furniture: a team of five and 17 tracked requirements',
    href: '/projects/haguchi-furniture',
  },
  {
    step: 'Check',
    roles: 'All three',
    body: 'Measure it before trusting it. Agree on the rules first, test against them, then publish the weak numbers too.',
    proof: 'ViMovieABSA: guidelines and quality scores for five annotators',
    href: '/projects/vimovieabsa',
  },
];

/** Analysis coursework that has no public repository to link to. */
export const casework = [
  {
    name: 'Patient Management System',
    year: '2024',
    role: 'Business analyst, Software Analysis and Design course',
    summary:
      'Wrote the complete SRS and modelled the use cases, activity diagrams and ERD for the full scope. Planned sprints and tracked the backlog in Jira, and prototyped the key screens in Figma to check the flows before any code.',
    result: '9.0 out of 10',
  },
  {
    name: 'IT upgrade proposal for Saigon Co.op',
    year: '2024',
    role: 'Team leader and business analyst, IT Infrastructure course',
    summary:
      'Assessed the retailer’s current infrastructure and e-commerce system, gathered stakeholder requirements, and proposed a target solution with a cost-benefit analysis and a phased roadmap.',
    result: '9.5 out of 10',
  },
];
