export const categories = [
  'Business analysis',
  'Product design',
  'Artificial intelligence',
  'Machine learning',
  'LLM applications',
  'Software engineering',
  'Web development',
] as const;
export type Category = (typeof categories)[number];

export type Shot = { src: string; alt: string };
export type Visual = { kind: 'image'; image: Shot } | { kind: 'annotation' } | { kind: 'matrix' } | { kind: 'survey' };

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
  stories?: string[];
  /** The first cell of each row must be unique. */
  table?: { title: string; note: string; head: string[]; rows: string[][] };
  limits: string;
  stack: string[];
  role: string;
  repo: string;
  /** What the repository holds, when it is not code. */
  repoLabel?: string;
  demo?: { label: string; href: string };
  gallery?: Shot[];
};

const github = 'https://github.com/AlyThien';

export const projects: Project[] = [
  {
    slug: 'lyra',
    name: 'Lyra',
    year: '2025',
    summary:
      'Product discovery for an online tarot reading service: a survey with 92 responses, three competitor reviews, two personas and a clickable Figma prototype.',
    categories: ['Business analysis', 'Product design'],
    featured: true,
    visual: { kind: 'survey' },
    problem:
      'Young people want to try tarot online, but they struggle to find a reader they trust. Booking usually means sending a message on social media and waiting. Prices are rarely shown, and some people give up before asking.',
    approach:
      'We ran a Google Forms survey from 15 September to 1 October 2025, then reviewed three competing sites for learnability, efficiency and safety. The 80 people open to online readings also told us which features they wanted. The findings became an empathy map, two personas and four user journeys. Each pain point was matched to a design answer before we drew any screens in Figma.',
    features: [
      'Reader profiles with reviews, and booking on a calendar of open slots',
      'Three ways to get a reading, with a history of past ones',
      'A shop, a blog, search and support pages',
      'Mapped journeys for buying, booking, reading and looking back',
    ],
    stories: [
      'As a busy student, I want to use a tarot site at any time, without an algorithm drawing the cards, so that I get sincere guidance for my studies and career.',
      'As a graphic designer under constant deadlines, I want a clear and good-looking site where I draw the cards myself, so that I can relax and find ideas again.',
    ],
    table: {
      title: 'From pain point to requirement',
      note: 'Four problems from the research, and what we designed for each one.',
      head: ['Pain point', 'How it shows', 'What we designed'],
      rows: [
        ['Hard to choose the right reader', 'People fear picking someone who does not suit them', 'A standard reader profile with style, strongest topics, reviews and prices'],
        ['Booking takes too long', 'It happens in an inbox, and slots are missed', 'A calendar that shows open times and books at once'],
        ['Chat readings feel distant', 'The reading does not feel real', 'Chat or video call, both inside the site'],
        ['Unclear price and length', 'People feel too shy to ask, so they leave', 'Fixed packages of 15, 30, 45 and 60 minutes with the price shown'],
      ],
    },
    limits:
      'The survey told us 66 of 80 people would use a phone, yet we designed for desktop first. The next version should start with mobile. Most answers came from students, and the prototype was never tested with real users.',
    stack: ['Google Forms', 'Figma', 'User research', 'Personas', 'User journeys'],
    role: 'One of five team members. I ran the survey, analysed the answers and worked on the personas and user stories. I also designed the home page, the About page and the shared components, and edited the final report.',
    repo: `${github}/IE106_UIT_UserInterfaceDesign`,
    repoLabel: 'Report (Vietnamese)',
    gallery: [
      { src: '/images/projects/lyra-booking.webp', alt: 'Lyra booking screen with four session lengths, their prices and a calendar' },
      { src: '/images/projects/lyra-checkout.webp', alt: 'Lyra booking details with a choice of chat or video call and the total price' },
    ],
  },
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
    slug: 'haguchi-furniture',
    name: 'Haguchi Furniture',
    year: '2025',
    summary: 'A bilingual online furniture store built by a team of five, which I led.',
    categories: ['Business analysis', 'Web development', 'Software engineering'],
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
    table: {
      title: 'Requirements and status',
      note: 'The list from the project README, with who needs each feature and how far we got.',
      head: ['ID', 'Feature', 'Who it is for', 'Done'],
      rows: [
        ['A1', 'Sign in', 'Guest', '100%'],
        ['A2', 'Search products', 'Guest, customer', '30%'],
        ['A3', 'Browse the product list', 'Guest, customer', '100%'],
        ['A4', 'View product details', 'Guest, customer', '100%'],
        ['A5', 'Filter products', 'Guest, customer', '0%'],
        ['A6', 'View my profile', 'Customer', '80%'],
        ['A7', 'Edit my profile', 'Customer', '90%'],
        ['A8', 'Sign out', 'Customer', '100%'],
        ['A9', 'Add to cart', 'Guest, customer', '100%'],
        ['A10', 'Manage the cart', 'Guest, customer', '100%'],
        ['A11', 'Place an order', 'Guest, customer', '100%'],
        ['A12', 'Pay', 'Guest, customer', '100%'],
        ['A13', 'View order history', 'Customer', '50%'],
        ['A14', 'Write a review', 'Customer', '100%'],
        ['A15', 'Manage orders', 'Admin', '100%'],
        ['A16', 'Manage stock', 'Admin', '90%'],
        ['A17', 'Sales reports', 'Admin', '0%'],
      ],
    },
    limits: 'There is no back end, so orders and payments are only simulated. Product filters and sales reports were never started.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    role: 'Team lead of five. I turned the needs of the shop into user stories, tracked the work on Trello and made 153 of the 234 commits.',
    repo: `${github}/Furniture-Shopping-Web`,
    gallery: [
      { src: '/images/projects/haguchi-home.webp', alt: 'Haguchi home page over a dim garden living room' },
      { src: '/images/projects/haguchi-about.webp', alt: 'About page introducing the student team from UIT' },
    ],
  },
  {
    slug: 'danang-for-less',
    name: 'Da Nang For Less',
    year: '2026',
    summary: 'A travel site for finding tours and places to stay in Da Nang, usable in seven languages.',
    categories: ['Product design', 'Web development'],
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
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
