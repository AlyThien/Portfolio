export const categories = [
  'Artificial intelligence',
  'Machine learning',
  'LLM applications',
  'Software engineering',
  'Web development',
] as const;
export type Category = (typeof categories)[number];

export type Shot = { src: string; alt: string };
export type Visual = { kind: 'image'; image: Shot } | { kind: 'annotation' } | { kind: 'matrix' };

export type Project = {
  slug: string;
  name: string;
  year: string;
  summary: string;
  categories: Category[];
  featured?: boolean;
  visual: Visual;
  problem: string;
  approach: string;
  features: string[];
  limits: string;
  stack: string[];
  role: string;
  repo: string;
  demo?: { label: string; href: string };
  gallery?: Shot[];
};

const github = 'https://github.com/AlyThien';

export const projects: Project[] = [
  {
    slug: 'vimovieabsa',
    name: 'ViMovieABSA',
    year: '2026',
    summary:
      'A public dataset of 10,797 Vietnamese film comments, each labelled for what the viewer thought of the plot, acting, directing, music and visuals.',
    categories: ['Artificial intelligence', 'Machine learning', 'LLM applications'],
    featured: true,
    visual: { kind: 'annotation' },
    problem:
      'A single film comment can praise the music and dislike the plot. One positive or negative score loses that. The repository presents this as the first Vietnamese dataset of its kind for films.',
    approach:
      'Comments come from YouTube, Facebook, VnExpress and TikTok. A tuned few-shot prompt with gemma-4-31b wrote the first labels, and only labels with a confidence of 0.75 or more were kept. Five trained native speakers then annotated and verified 913 comments. Four baseline models were scored on the result.',
    features: [
      'Six aspects per comment: overall, plot, acting, director, music and visual',
      'Four labels per aspect: positive, negative, neutral, or not mentioned',
      'Annotator agreement reported separately for finding an aspect and for judging its sentiment',
      'A fixed split of 8,637 training and 2,160 test comments',
    ],
    limits:
      'Directing is still hard. PhoBERT wins on five aspects, but on directing plain logistic regression scores higher (0.557 against 0.544).',
    stack: ['Python', 'PhoBERT', 'gemma-4-31b', 'pandas', 'Jupyter'],
    role: 'First author of the paper. I wrote the annotation guidelines and the testing protocol, and I maintain the repository.',
    repo: `${github}/ViMovieABSA-A-Vietnamese-Aspect-Based-Sentiment-Dataset-for-Movie-Reviews-with-Reliability-Decompos`,
  },
  {
    slug: 'danang-for-less',
    name: 'Da Nang For Less',
    year: '2026',
    summary: 'A travel site for finding tours and places to stay in Da Nang, usable in seven languages.',
    categories: ['Web development'],
    featured: true,
    visual: {
      kind: 'image',
      image: { src: '/images/projects/danang-home.webp', alt: 'Da Nang For Less home page with a tour search bar over a photo of My Khe beach' },
    },
    problem:
      'Visitors to Da Nang compare tours, hotels and prices in their own language. The site has to feel native to a Korean, Russian or Hindi reader, and still be quick to search.',
    approach:
      'The screens were designed in Figma first, then built as plain HTML and JavaScript modules with Tailwind CSS. A small translation engine swaps every string and remembers the choice. Filtering, booking totals and the wishlist each live in their own module.',
    features: [
      'Vietnamese, English, Chinese, Korean, Japanese, Hindi and Russian',
      'Tour and stay listings with price, area and sorting filters',
      'A booking flow that recalculates the total as guests, rooms and promo codes change',
      'Wishlist, traveller account and admin screens',
    ],
    limits: 'It is a front end. Tours and prices are sample data, and signing in is a demo rather than a real account system.',
    stack: ['JavaScript', 'HTML', 'Tailwind CSS', 'Figma', 'Vercel'],
    role: 'Sole contributor, from the Figma screens to deployment.',
    repo: `${github}/danang-for-less`,
    demo: { label: 'Visit the site', href: 'https://danang-for-less.vercel.app' },
    gallery: [
      { src: '/images/projects/danang-tours.webp', alt: 'Tour listing with filters for type, duration and price' },
      { src: '/images/projects/danang-stays.webp', alt: 'Hotel listing with search dates, star rating and price filters' },
    ],
  },
  {
    slug: 'haguchi-furniture',
    name: 'Haguchi Furniture',
    year: '2025',
    summary: 'A bilingual online furniture store built by a team of five, which I led.',
    categories: ['Web development', 'Software engineering'],
    visual: {
      kind: 'image',
      image: { src: '/images/projects/haguchi-sofas.webp', alt: 'Haguchi sofa collection page with six sofas and their prices' },
    },
    problem:
      'A web technology course project with a real brief: a store for nature-inspired furniture that a guest can use end to end, from browsing to payment.',
    approach:
      'We wrote it in HTML, CSS and JavaScript without a framework. Header and footer load as shared partials, and every page reads its English and Vietnamese text from its own JSON file.',
    features: [
      'Product pages, cart, checkout and payment screens',
      'Guest, customer and admin roles with separate screens',
      'Order and stock management for the shop owner',
      'English and Vietnamese throughout',
    ],
    limits: 'There is no back end. The README tracks every feature by completion, including product filters and sales reports at 0%.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    role: 'Team lead of five. I made 153 of the 234 commits.',
    repo: `${github}/Furniture-Shopping-Web`,
    gallery: [
      { src: '/images/projects/haguchi-home.webp', alt: 'Haguchi home page over a dim garden living room' },
      { src: '/images/projects/haguchi-about.webp', alt: 'About page introducing the student team from UIT' },
    ],
  },
  {
    slug: 'deface-detector',
    name: 'Deface Detector',
    year: '2025',
    summary: 'Upload a screenshot of a website and a neural network tells you whether it has been defaced.',
    categories: ['Artificial intelligence', 'Machine learning'],
    visual: { kind: 'matrix' },
    problem:
      'When attackers replace a home page, the change is obvious to a person and invisible to an uptime monitor. The page still loads. It just says something else.',
    approach:
      'Crawlers collected screenshots of defaced sites from Zone-H, and keyword checks on the page text helped sort them. A TensorFlow image classifier learned the difference, and FastAPI serves it to a small upload page.',
    features: [
      'Drag and drop a screenshot to get a verdict',
      'Crawlers for both page text and page images',
      'A FastAPI endpoint that resizes the image and runs the Keras model',
      'Training curves and a confusion matrix published in the README',
    ],
    limits:
      'Validation accuracy fell to about 40% around epoch 17 before recovering above 80%, so training was not stable. The model also misses more defaced pages (14) than it flags by mistake (5).',
    stack: ['Python', 'TensorFlow', 'Keras', 'FastAPI', 'JavaScript', 'Tailwind CSS'],
    role: 'Team lead, working on the Python back end and the classifier. A coursework project for IE105.',
    repo: `${github}/Regconize-Deface-Web`,
    demo: { label: 'Watch the demo', href: 'https://drive.google.com/file/d/1pgulZpJ2nHB4fPGrWt6pDHBnwNbHlev3/view?usp=sharing' },
  },
  {
    slug: 'medical-web',
    name: 'Medical Web',
    year: '2026',
    summary: 'A small hospital records system that follows a patient from registration to prescription.',
    categories: ['Software engineering', 'Web development'],
    visual: {
      kind: 'image',
      image: { src: '/images/projects/medical-web.webp', alt: 'Medical Web patient records screen with tabs for diagnosis, techniques, prescriptions and invoices' },
    },
    problem:
      'A clinic visit creates linked records: the patient, the diagnosis, the procedures and the prescription. Staff need them in one place and in the right order.',
    approach:
      'An Express API sits between a single-page front end and a SQL Server database. Medicines and medical techniques are searched from imported catalogues rather than typed by hand.',
    features: [
      'Create, edit, search and remove patient records',
      'Visit history with diagnosis, techniques and prescription per visit',
      'Lookup against a medicine price list and a technique catalogue',
    ],
    limits: 'It is a school demo. The schema has no foreign keys, so the API carries the job of keeping records consistent.',
    stack: ['Node.js', 'Express', 'SQL Server', 'JavaScript', 'HTML'],
    role: 'Sole contributor: database, API and front end.',
    repo: `${github}/Medical_Web`,
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
