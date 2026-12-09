export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  focus: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Web' | 'Database & Tools';
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web Development' | 'Computer Vision';
  technologies: string[];
  summary: string;
  overview: string;
  highlights: string[];
  imagePath: string;
  imageAlt: string;
  repoPlaceholder: string;
  demoPlaceholder: string;
}

export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin';
  label: string;
  displayValue: string;
  placeholderNote: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Kavyashree N',
  role: 'Computer Science Engineering Student',
  headline: 'Building thoughtful software and structured web experiences.',
  introduction:
    'I am Kavyashree N, a Computer Science Engineering student focused on developing clean, reliable software applications and responsive web interfaces.',
  careerObjective:
    'Seeking opportunities in software development where I can apply my foundation in programming, web technologies, database management, and cloud computing fundamentals while contributing to practical engineering teams.',
  aboutSummary:
    'I am a passionate Computer Science Engineering student interested in software development and technology. From foundational programming in C and Python to building responsive websites with HTML, CSS, and JavaScript, I enjoy turning core concepts into working applications.',
  aboutDetail:
    'With a Diploma in Computer Science Engineering from R L Jalappa Polytechnic and ongoing B.Tech studies at REVA University, I continue strengthening my problem-solving skills, database knowledge, and version control workflows using Git and GitHub.',
  profileImagePath: '/src/assets/images/profile_kavyashree_portrait_1796797275519.jpg',
  profileImageAlt: 'Portrait of Kavyashree N, Computer Science Engineering student',
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'reva-btech',
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'REVA University',
    period: 'Undergraduate Program',
    status: 'Pursuing',
    focus:
      'Advancing core computer science foundations across software engineering, data management, and modern computing systems.',
  },
  {
    id: 'jalappa-diploma',
    degree: 'Diploma in Computer Science Engineering',
    institution: 'R L Jalappa Polytechnic',
    period: '2023–2026',
    status: 'Diploma Track',
    focus:
      'Built practical programming discipline in C, Python, web development fundamentals, and relational database concepts.',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    summary: 'Structured programming, memory fundamentals, control flow, and algorithmic logic.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    summary: 'Scripting, data handling, problem-solving, and computer vision workflows.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web',
    summary: 'Semantic document structure and accessible web page layouts.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web',
    summary: 'Responsive styling, grid and flexbox architecture, and visual hierarchy.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web',
    summary: 'Interactive client-side behavior, DOM manipulation, and UI state logic.',
  },
  {
    id: 'dbms',
    name: 'DBMS',
    category: 'Database & Tools',
    summary: 'Relational schema design, structured queries, and organized data storage.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Database & Tools',
    summary: 'Local version control, branching, commit history tracking, and collaboration.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Database & Tools',
    summary: 'Remote repository hosting, code sharing, and project documentation.',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking System',
    category: 'Web Development',
    technologies: ['HTML', 'CSS', 'JavaScript', 'DBMS'],
    summary:
      'A cricket match ticket booking application designed to streamline match browsing, seat category selection, and reservation confirmation.',
    overview:
      'The IPL Ticket Booking System organizes match schedules, stadium seating tiers, and booking details into a structured user workflow backed by database concepts.',
    highlights: [
      'Structured match schedule and stadium stand selection flow',
      'Clear ticket summary and booking confirmation interface',
      'Organized data modeling concepts for matches, seats, and bookings',
    ],
    imagePath: '/src/assets/images/project_ipl_booking_1796796274195.jpg',
    imageAlt: 'IPL Ticket Booking System interface displayed on a desktop monitor',
    repoPlaceholder: 'GitHub repository URL placeholder — add your repository link when published.',
    demoPlaceholder: 'Live demo URL placeholder — add your deployment link when hosted.',
  },
  {
    id: 'brew-haven',
    title: 'Brew Haven Coffee Shop Website',
    category: 'Web Development',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'A responsive café website built for Brew Haven Coffee Shop, presenting menu offerings, brand story, and clear navigation across devices.',
    overview:
      'Designed to deliver a clean, welcoming hospitality experience on desktop, tablet, and mobile screens with structured typography and intuitive menu browsing.',
    highlights: [
      'Responsive multi-device layout for desktop, tablet, and mobile viewports',
      'Organized beverage and bakery menu presentation',
      'Interactive front-end navigation and clean visual hierarchy',
    ],
    imagePath: '/src/assets/images/project_brew_haven_1796796274612.jpg',
    imageAlt: 'Brew Haven Coffee Shop Website displayed on a laptop and tablet next to coffee',
    repoPlaceholder: 'GitHub repository URL placeholder — add your repository link when published.',
    demoPlaceholder: 'Live demo URL placeholder — add your deployment link when hosted.',
  },
  {
    id: 'facial-expression-recognition',
    title: 'Facial Expression Recognition System',
    category: 'Computer Vision',
    technologies: ['Python', 'Computer Vision'],
    summary:
      'A computer vision system focused on analyzing facial features from visual input to classify human expressions.',
    overview:
      'Explores image processing and pattern recognition concepts in Python to identify facial regions and categorize expression states.',
    highlights: [
      'Face region detection and visual feature preprocessing pipeline',
      'Expression classification workflow structured in Python',
      'Foundation in applied computer vision and model evaluation concepts',
    ],
    imagePath: '/src/assets/images/project_facial_recognition_1796796275925.jpg',
    imageAlt: 'Facial Expression Recognition System landmark detection visualization',
    repoPlaceholder: 'GitHub repository URL placeholder — add your repository link when published.',
    demoPlaceholder: 'Demo / documentation URL placeholder — add your project link when available.',
  },
];

export const CERTIFICATIONS_LIST = [
  {
    id: 'infosys-cloud',
    title: 'Cloud Computing Certification',
    issuer: 'Infosys',
    summary:
      'Completed Infosys Cloud Computing certification covering foundational cloud service models, deployment concepts, and modern cloud infrastructure principles.',
    credentialPlaceholder: 'Credential ID / Certificate Link Placeholder',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'Add Email Address (Placeholder)',
    placeholderNote:
      'Email address placeholder — replace with Kavyashree N’s preferred email address, or use the contact form to send an inquiry.',
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/username-placeholder',
    placeholderNote:
      'GitHub profile URL placeholder — update this link with Kavyashree N’s GitHub profile URL.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/profile-placeholder',
    placeholderNote:
      'LinkedIn profile URL placeholder — update this link with Kavyashree N’s LinkedIn profile URL.',
  },
];
