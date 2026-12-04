export type PageId =
  | 'landing'
  | 'home'
  | 'about'
  | 'education'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'certifications'
  | 'achievements'
  | 'sports'
  | 'creative'
  | 'volunteering'
  | 'contact';

export interface NavPageMeta {
  id: PageId;
  label: string;
  shortDesc: string;
  sectionCode: string;
}

export const NAV_PAGES: NavPageMeta[] = [
  { id: 'home', label: 'Home', shortDesc: 'Overview & first impression', sectionCode: '01' },
  { id: 'about', label: 'About Me', shortDesc: 'Background & engineering focus', sectionCode: '02' },
  { id: 'education', label: 'Education', shortDesc: 'School, Diploma & B.Tech timeline', sectionCode: '03' },
  { id: 'skills', label: 'Skills', shortDesc: 'Frontend, Docker & Git workflow', sectionCode: '04' },
  { id: 'projects', label: 'Projects', shortDesc: '7 practical software projects', sectionCode: '05' },
  { id: 'experience', label: 'Internship Experience', shortDesc: 'Elite Forums & internship offers', sectionCode: '06' },
  { id: 'certifications', label: 'Certifications', shortDesc: 'Verified courses & credentials', sectionCode: '07' },
  { id: 'achievements', label: 'Achievements', shortDesc: 'Drawing 1st place, essays & contests', sectionCode: '08' },
  { id: 'sports', label: 'Sports', shortDesc: 'Box Cricket, Chess, Carrom & Throwball', sectionCode: '09' },
  { id: 'creative', label: 'Creative Activities', shortDesc: 'Art, Rangoli & technical posters', sectionCode: '10' },
  { id: 'volunteering', label: 'NSS & Volunteering', shortDesc: 'Community outreach & social service', sectionCode: '11' },
  { id: 'contact', label: 'Contact', shortDesc: 'Get in touch & connect directly', sectionCode: '12' },
];

export type ProjectStatus = 'Completed' | 'Currently in Development' | 'In Progress';
export type ProjectCategory =
  | 'All'
  | 'Analytics & SaaS'
  | 'AI & Voice'
  | 'Enterprise & Global'
  | 'In Progress';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  summary: string;
  features: string[];
  technologies: string[];
  screenshot?: string;
  screenshotAlt?: string;
  liveUrl: string;
  githubUrl: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: { name: string; level?: string }[];
}

export interface InternshipItem {
  id: string;
  title: string;
  organization: string;
  status: 'Completed' | 'Selection Confirmed' | 'Offer Letter Received';
  duration: string;
  period: string;
  credentialRef?: string;
  details: string[];
  certificateImage?: string;
  secondaryImage?: string;
  secondaryLabel?: string;
  signatory?: string;
  editableNote?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  skills: string[];
  category: 'Core Program' | 'AI & Data' | 'Development' | 'Government & Quiz';
  image: string;
  alt: string;
}

export interface VolunteeringItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  responsibilities: string[];
  image?: string;
  imageCaption?: string;
  imageAlt?: string;
  note?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  statusOrScore: string;
  completionState: 'Completed' | 'Currently Pursuing';
  details: string;
  activities?: string[];
  image?: string;
  imageAlt?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  recognitionType: string;
  dateOrPeriod: string;
  summary: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  secondaryLabel?: string;
}

export interface CreativeWorkItem {
  id: string;
  title: string;
  medium: string;
  recognition: string;
  description: string;
  image: string;
  alt: string;
}

export interface SportPhoto {
  id: string;
  image: string;
  caption: string;
  alt: string;
}

export interface SportCategory {
  id: 'box-cricket' | 'chess' | 'carrom' | 'throwball';
  name: string;
  summary: string;
  traits: string;
  photos: SportPhoto[];
}

export const PROFILE_INFO = {
  shortName: 'Dikshitha Naik',
  fullName: 'Dikshitha Purushottam Naik',
  role: 'Computer Engineering Student | Frontend Developer | Aspiring Software Engineer',
  location: 'Virar, India',
  campusLocation: 'Vasai, Maharashtra, India',
  email: 'naikdikshitha.1359@gmail.com',
  phone: '9967140936',
  linkedin: 'https://www.linkedin.com/in/dikshitha-naik-064953317',
  github: 'https://github.com/naiknandhini3599-proj',
  profileImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.43.58_PM_85e16cac.jpeg',
  workspaceImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_10.17.59_PM__1__dfede0d7.jpeg',
};

export const HERO_HIGHLIGHTS = [
  { label: 'Diploma Aggregate', value: '91.71%', detail: 'VIVA Institute · Grade A+' },
  { label: 'B.Tech Track', value: 'VCET', detail: 'Computer Engineering' },
  { label: 'Industry Internship', value: '12 Weeks', detail: 'Elite Forums Software Intern' },
  { label: 'Certifications', value: '11+', detail: 'edQuest, Simplilearn & CodeSignal' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend Development',
    description:
      'Building responsive, organized web interfaces with foundational frontend languages while continuously expanding modern framework depth.',
    skills: [
      { name: 'HTML', level: 'Core Foundation' },
      { name: 'CSS', level: 'Responsive Layouts' },
      { name: 'JavaScript', level: 'Basic' },
      { name: 'TypeScript', level: 'Basic' },
    ],
  },
  {
    category: 'Tools & Technologies',
    description:
      'Practical project workflow experience containerizing applications, tracking versions, and collaborating through repositories.',
    skills: [
      { name: 'Docker', level: 'Project Experience' },
      { name: 'Git', level: 'Version Control' },
      { name: 'GitHub', level: 'Collaboration & Hosting' },
    ],
  },
  {
    category: 'Coursework & Training Exposure',
    description:
      'Foundational exposure gained through verified certifications, workshops, and a 12-week software engineering internship.',
    skills: [
      { name: 'Python & ML Basics', level: 'Certified Coursework' },
      { name: 'MERN Stack Fundamentals', level: 'Training Certification' },
      { name: 'Prompt Engineering Basics', level: 'CodeSignal Certified' },
      { name: 'Data Analytics Foundations', level: 'HP LIFE Certified' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'revenue-analytics',
    number: '01',
    title: 'Business Performance & Revenue Analytics Dashboard',
    category: 'Analytics & SaaS',
    status: 'Completed',
    summary:
      'An intelligent business analytics platform designed to track leads, analyze quotations, monitor deals, and present revenue performance through organized visualizations and data insights.',
    features: [
      'Lead tracking, quotation analysis, and deal pipeline monitoring in one workspace',
      'Interactive 3D bar visualizations with live performance metrics',
      'Quote-to-Deal conversion efficiency tracking and recognized deal value insights',
      'Indian Rupee (INR) formatting and enterprise reconciliation without double-counting',
    ],
    technologies: ['Web Dashboard', 'Interactive 3D Analytics', 'Vercel Deployment'],
    screenshot: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.47.02_PM_ba3aee82.jpeg',
    screenshotAlt: 'RevenueAnalytics dashboard interface showing 3D bar charts and conversion metrics',
    liveUrl: 'https://buisness-performance-revenue-analyt.vercel.app',
    githubUrl: 'https://github.com/naiknandhini3599-proj',
  },
  {
    id: 'vyapaar-voice',
    number: '02',
    title: 'VyapaarVoice',
    category: 'AI & Voice',
    status: 'Completed',
    summary:
      'A recently developed retail store financial and operations dashboard built for Kirana and general stores, combining billing, inventory tracking, and voice-assisted workflows.',
    features: [
      'Live Store Financial Pulse displaying today’s sales, expenses, net profit, and pending udhaar',
      'Core operations modules: Sales, Expense, Customer, Udhaar, and Inventory Management',
      'Books & Billing suite: Business Ledger, Profit & Loss, Financial Reports, Invoices, and Sales Returns',
      'Voice Assistant, AI Daily Briefing, multi-language selector, 7-Day Sales vs Expenses chart, and Low Stock Watch',
    ],
    technologies: ['Voice Assistant UI', 'Financial Dashboard', 'Render Hosting'],
    screenshot: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.44.36_PM_ef81aeeb.jpeg',
    screenshotAlt: 'VyapaarVoice dashboard showing Live Store Financial Pulse and store ledger navigation',
    liveUrl: 'https://vyapaarvoice.onrender.com/dashboard',
    githubUrl: 'https://github.com/naiknandhini3599-proj',
  },
  {
    id: 'maillist',
    number: '03',
    title: 'MailList',
    category: 'Enterprise & Global',
    status: 'Completed',
    summary:
      'A structured mailing list and communication workflow project focused on organized contact handling and streamlined message distribution. Screenshot preview awaiting final upload.',
    features: [
      'Structured list organization and clean UI workflow',
      'Project documentation and repository details editable in configuration',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: '',
    githubUrl: 'https://github.com/naiknandhini3599-proj',
  },
  {
    id: 'smart-crm',
    number: '04',
    title: 'Smart Institutional CRM',
    category: 'Enterprise & Global',
    status: 'Completed',
    summary:
      'A multi-tenant operating system designed for modern educational institutions, unifying administration, faculty workflows, and student portals in one structured platform.',
    features: [
      'Multi-tenant architecture with dedicated institution database isolation',
      'Role-based access control and dedicated portals for administrators, faculty, and students',
      'Conflict-free scheduling, end-to-end assignment workflows, and interactive quizzes',
      'Real-time institutional analytics and institution registration onboarding',
    ],
    technologies: ['Multi-Tenant Architecture', 'Role-Based Access Control', 'Web Platform'],
    screenshot: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.47.12_PM_14e83406.jpeg',
    screenshotAlt: 'Smart Institutional CRM hero page highlighting multi-tenant isolation and role portals',
    liveUrl: '',
    githubUrl: 'https://github.com/naiknandhini3599-proj',
  },
  {
    id: 'global-reach',
    number: '05',
    title: 'Global Reach – International Buyer Dashboard',
    category: 'Enterprise & Global',
    status: 'Completed',
    summary:
      'An international trade discovery platform built to help businesses identify potential overseas buyers, evaluate market opportunities, and organize export outreach.',
    features: [
      'Interactive 3D globe to inspect international trade corridors',
      'Market Intelligence & Opportunity Radar with country buyer breakdowns (USA, UK, Canada, Australia)',
      'Business relationship mapping and automated follow-up workflows',
      'Structured Excel dataset export along with API and manual export options',
    ],
    technologies: ['Interactive 3D Globe', 'Data Export', 'Dashboard UI'],
    screenshot: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.47.08_PM_bda083ca.jpeg',
    screenshotAlt: 'GlobalReach landing dashboard featuring an interactive 3D globe and country buyer cards',
    liveUrl: '',
    githubUrl: 'https://github.com/naiknandhini3599-proj',
  },
  {
    id: 'hirenexa-ai',
    number: '06',
    title: 'HireNexa AI',
    category: 'In Progress',
    status: 'Currently in Development',
    summary:
      'An AI-powered hiring platform currently in active development, focused on modernizing recruitment workflows and candidate evaluation.',
    features: [
      'Currently in active development — core platform screens and workflows being built',
      'Screenshot preview will be added once the interface milestone is finalized',
    ],
    technologies: ['In Development'],
    liveUrl: '',
    githubUrl: 'https://github.com/naiknandhini3599-proj',
  },
  {
    id: 'shadowverse',
    number: '07',
    title: 'Shadowverse – 60 Second Riff',
    category: 'In Progress',
    status: 'In Progress',
    summary:
      'An interactive creative project currently in progress, with ongoing interface refinements and pending feature work.',
    features: [
      'Currently in progress — core concept and layout under active iteration',
      'Screenshot preview will be attached upon completion of the current milestone',
    ],
    technologies: ['In Progress'],
    liveUrl: '',
    githubUrl: 'https://github.com/naiknandhini3599-proj',
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'elite-forums',
    title: 'Software Engineer Intern',
    organization: 'ELITE FORUMS',
    status: 'Completed',
    duration: '12 Weeks',
    period: '01/06/2025 — 30/08/2025',
    details: [
      'Completed a 12-week internship from 01/06/2025 to 30/08/2025 at ELITE FORUMS as a Software Engineer.',
      'Contributed to technical projects involving full stack development, generative AI, Python, and data analytics.',
      'Recognized in the official internship letter for strong technical skills, adaptability, consistent results, and proactive attitude.',
    ],
    certificateImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.53.14_PM_6b4b0b21.jpeg',
    secondaryImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.53.14_PM__1__b2ff9363.jpeg',
    secondaryLabel: 'Team & Presentation',
    signatory: 'Suchita Nigam, Project Manager (Dated 30-08-2025)',
  },
  {
    id: 'nayepankh-internship',
    title: 'Front End Development Intern (Selected)',
    organization: 'NayePankh Foundation (via Internshala)',
    status: 'Selection Confirmed',
    duration: 'Duration editable upon completion',
    period: 'Selected · November 19, 2026',
    credentialRef: 'Certificate No: 7s2kbz8a1bu',
    details: [
      'Secured Front End Development internship selection at NayePankh Foundation through Internshala.',
      'Selection certificate issued on November 19, 2026; completion status is intentionally not marked completed until final completion confirmation is issued.',
    ],
    certificateImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.44.51_PM__2__57c7f1aa.jpeg',
    secondaryImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.44.51_PM__1__83895bf6.jpeg',
    secondaryLabel: 'Selection Email',
    signatory: 'Sarvesh Agrawal, Founder & CEO, Internshala',
    editableNote: 'Editable fields: Start/End Dates, Assigned Frontend Tasks, and Final Outcomes.',
  },
  {
    id: 'oasis-infobyte',
    title: 'Web Development and Designing Intern',
    organization: 'Oasis Infobyte (AICTE Fellowship Program)',
    status: 'Offer Letter Received',
    duration: '1 Month',
    period: 'Offer Issued · 05 December 2026',
    credentialRef: 'Ref: OIB/D2/IP1768',
    details: [
      'Received official Internship Offer Letter for Web Development and Designing spanning a 1-month fellowship duration.',
      'Listed accurately as Offer Letter Received; tasks and GitHub deliverables can be added as milestones progress.',
    ],
    certificateImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.44.51_PM_75af6364.jpeg',
    secondaryImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.44.50_PM__2__6af49b92.jpeg',
    secondaryLabel: 'Orientation Email',
    signatory: 'Ayush Chaudhary, Program Coordinator',
    editableNote: 'Editable fields: Task List Submissions, Project Links, and Completion Date.',
  },
  {
    id: 'cognifyz-solutions',
    title: 'Web Development Intern',
    organization: 'Cognifyz IT Solutions Pvt. Ltd.',
    status: 'Offer Letter Received',
    duration: 'Offer Duration Editable',
    period: 'Offer Issued · 02/12/2026',
    credentialRef: 'Ref: CTI/A1/C447761',
    details: [
      'Received official Internship Offer Letter for the position of Web Development Intern at Cognifyz IT Solutions Pvt. Ltd.',
      'Listed honestly as Offer Letter Received with space to record completed web development tasks.',
    ],
    certificateImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.44.50_PM__1__f5ec86d4.jpeg',
    secondaryImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.44.50_PM_f62b7045.jpeg',
    secondaryLabel: 'Offer Email',
    signatory: 'Cognifyz IT Solutions Pvt. Ltd.',
    editableNote: 'Editable fields: Assigned Tasks, Duration, and Final Completion Status.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-dev-quest',
    title: '30 Hours Development Quest – Full Stack, ML & Problem Solving',
    issuer: 'edQuest (Surfboard Ventures & VIVA Institute of Technology)',
    issued: 'March 2026',
    credentialId: 'COLLAB_CERT-NYVPBRFG',
    skills: ['Model Monitoring', 'AI Model Deployment', 'MERN Stack', 'ML Engineering', 'Problem Solving'],
    category: 'Core Program',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.49.08_PM__1__9884ae82.jpeg',
    alt: 'edQuest 30 Hours Development Quest program certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-mern',
    title: 'MERN Stack Development',
    issuer: 'edQuest',
    issued: 'February 2026',
    credentialId: 'EDQ-CODING-JEAWBJZ',
    skills: ['MERN Stack', 'MongoDB', 'Web Development'],
    category: 'Development',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.48.27_PM__1__f02e7c16.jpeg',
    alt: 'edQuest MERN Stack Development certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-problem-solving',
    title: 'Decode Problem Solving Certification',
    issuer: 'edQuest',
    issued: 'February 2026',
    credentialId: 'EDQ-SOFT_SKILLS-KIYNTBIK',
    skills: ['Problem Solving', 'Analytical Skills'],
    category: 'Core Program',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.48.27_PM_95955770.jpeg',
    alt: 'edQuest Decode Problem Solving certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-ml-eng',
    title: 'ML Engineering',
    issuer: 'edQuest',
    issued: 'February 2026',
    credentialId: 'EDQ-CODING-ZQEJWMBK',
    skills: ['Machine Learning', 'Python'],
    category: 'AI & Data',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.48.26_PM__2__c92b40c2.jpeg',
    alt: 'edQuest ML Engineering certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-ml-python',
    title: 'Machine Learning Using Python',
    issuer: 'Simplilearn Education (SkillUP)',
    issued: 'July 2025',
    credentialId: '8566834',
    skills: ['Machine Learning', 'Python'],
    category: 'AI & Data',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.48.26_PM_a3e8b380.jpeg',
    alt: 'Simplilearn Machine Learning Using Python certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-python-beginners',
    title: 'Python for Beginners',
    issuer: 'Simplilearn Education (SkillUP)',
    issued: 'July 2025',
    credentialId: '8559986',
    skills: ['Python', 'Problem Solving'],
    category: 'Development',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.48.25_PM__1__f641a9a9.jpeg',
    alt: 'Simplilearn Python for Beginners certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-js',
    title: 'Getting Started With JavaScript',
    issuer: 'CodeSignal',
    issued: 'July 2025',
    skills: ['JavaScript', 'JavaScript Fundamentals'],
    category: 'Development',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.48.26_PM__1__338e6bc1.jpeg',
    alt: 'CodeSignal Getting Started with JavaScript certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-llms',
    title: 'Understanding LLMs and Basic Prompting Techniques',
    issuer: 'CodeSignal',
    issued: 'June 2025',
    skills: ['Prompt Engineering', 'LLM Fundamentals'],
    category: 'AI & Data',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.05_PM_33afd344.jpeg',
    alt: 'CodeSignal Understanding LLMs and Basic Prompting Techniques certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-data-science',
    title: 'Data Science and Data Analytics',
    issuer: 'HP LIFE (HP Foundation)',
    issued: 'July 2025',
    skills: ['Data Science', 'Data Analytics', 'Data-Driven Insights'],
    category: 'AI & Data',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.48.25_PM_dfe7e0e7.jpeg',
    alt: 'HP LIFE Data Science and Analytics certificate awarded to Dikshitha Naik',
  },
  {
    id: 'cert-isea-ai-quiz',
    title: 'Online Quiz on Safe and Responsible Use of Artificial Intelligence',
    issuer: 'MeitY (ISEA Project) & MyGov, Government of India',
    issued: 'Safer Internet Day Participation',
    skills: ['Responsible AI', 'Digital Safety Awareness'],
    category: 'Government & Quiz',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.05_PM__1__ad684516.jpeg',
    alt: 'MeitY ISEA and MyGov Safe and Responsible Use of AI Quiz certificate',
  },
  {
    id: 'cert-mospi-quiz',
    title: 'Quiz on the Household Income Survey (HIS)',
    issuer: 'MoSPI & MyGov, Government of India',
    issued: 'Certificate of Participation',
    skills: ['Economic Literacy', 'Data Awareness'],
    category: 'Government & Quiz',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.05_PM__2__8144d967.jpeg',
    alt: 'MoSPI and MyGov Household Income Survey quiz certificate',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-vcet',
    degree: 'B.Tech in Computer Engineering',
    institution: "Vidyavardhini's College of Engineering and Technology (VCET), Vasai",
    period: '2026 — Present',
    statusOrScore: 'Currently Pursuing',
    completionState: 'Currently Pursuing',
    details:
      'Advancing computer engineering foundations alongside frontend engineering, Docker-based builds, software product development, and campus technical & cultural clubs.',
    activities: [
      'Ek Bharat Shreshtha Bharat competition participation',
      'Building full-stack and analytics software projects alongside academics',
    ],
  },
  {
    id: 'diploma-viva',
    degree: 'Diploma in Computer Engineering',
    institution: 'VIVA Institute of Technology',
    period: 'July 2023 — May 2026',
    statusOrScore: 'Completed · Grade: A+ (91.71%)',
    completionState: 'Completed',
    details:
      'Successfully completed Diploma in Computer Engineering with Grade A+ and 91.71% aggregate, combining academic consistency with industry certifications, NSS service, and college competitions.',
    activities: [
      'Participated in technical workshops and seminars',
      'Volunteered for the college technical fest',
      'Active NSS volunteer and multi-sport varsity competitor',
    ],
  },
  {
    id: 'school-expert',
    degree: 'Secondary School Education (7th to 10th Standard)',
    institution: "Expert's International High School, Virar West",
    period: '7th — 10th Standard',
    statusOrScore: 'Passed with Distinction',
    completionState: 'Completed',
    details:
      'Completed foundational schooling from 7th to 10th standard with distinction, actively taking part in drawing competitions, essay writing, and extracurricular activities.',
    activities: [
      'Passed 10th Standard with Distinction',
      'Earned early certificates, trophies, and medals in school drawing & extracurricular contests',
    ],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.06_PM_174d9edd.jpeg',
    imageAlt: "Expert's International High School building in Virar West",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-drawing-1st',
    title: "1st Place — 'Save the Environment' Drawing Competition",
    organizer: 'VIVA School of Architecture & Indian Green Building Council (IGBC)',
    recognitionType: '1st Place Winner',
    dateOrPeriod: 'College Competition Winner',
    summary:
      'Secured 1st Place with the "Save Water — A Drop Saved Today Is A Life Tomorrow" poster, receiving official congratulations from VIVA School of Architecture and IGBC along with certificate and prize recognition.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.43.59_PM_c7a45df1.jpeg',
    imageAlt: 'Collage of Dikshitha Naik with 1st Place Drawing Competition certificate, mug, and Save Water artwork',
    secondaryImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.06_PM__2__d97b6aa6.jpeg',
    secondaryAlt: 'Official congratulatory email from VIVA School of Architecture confirming 1st Place in IGBC drawing competition',
    secondaryLabel: 'IGBC Confirmation Email',
  },
  {
    id: 'ach-essay-2026',
    title: 'National Essay Writing Competition, 2026',
    organizer: 'Centre for Excellence in Legal Writing (CELW), School of Law, IILM University, Gurugram',
    recognitionType: 'Certificate of Participation',
    dateOrPeriod: '2026',
    summary:
      'Participated in the Essay Writing Competition 2026 on the topic "Artificial Intelligence and the Law: Rights, Accountability and the Algorithmic State", representing VIVA Institute of Technology.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.04_PM_6e401849.jpeg',
    imageAlt: 'IILM University CELW Essay Writing Competition 2026 Certificate of Participation awarded to Dikshitha Naik',
    secondaryImage: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.37.59_PM_c8d633d9.jpeg',
    secondaryAlt: 'Dikshitha Naik participating in an essay writing session inside a college classroom',
    secondaryLabel: 'Essay Writing Session',
  },
  {
    id: 'ach-abacus-presentation',
    title: 'Project / ABACUS Campus Competition Participation',
    organizer: 'College Technical Auditorium',
    recognitionType: 'Certificate of Participation',
    dateOrPeriod: 'Campus Technical Event',
    summary:
      'Presented technical work and received a participation certificate on stage from faculty at the college auditorium.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.37.51_PM_a1837050.jpeg',
    imageAlt: 'Dikshitha Naik receiving an ABACUS participation certificate from faculty on the auditorium stage',
  },
  {
    id: 'ach-ebsb-vcet',
    title: 'Ek Bharat Shreshtha Bharat Competition',
    organizer: "Vidyavardhini's College of Engineering and Technology (VCET)",
    recognitionType: 'Certificate of Participation',
    dateOrPeriod: '08 September 2026',
    summary:
      'Participated in the Ganesh Idol Making / Essay Writing Competition organized under the Ek Bharat Shreshtha Bharat initiative at VCET.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.56.09_PM_0a652e86.jpeg',
    imageAlt: 'VCET Ek Bharat Shreshtha Bharat Certificate of Participation presented to Dikshitha Naik',
  },
];

export const CREATIVE_WORKS: CreativeWorkItem[] = [
  {
    id: 'creative-save-water',
    title: 'Save Water — Environmental Poster Artwork',
    medium: 'Hand-Painted Illustration',
    recognition: '1st Place Winner · VIVA School of Architecture & IGBC',
    description:
      'Detailed environmental poster illustrating water conservation ("A Drop Saved Today Is A Life Tomorrow") that earned 1st Place in the Save the Environment competition.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.43.59_PM_c7a45df1.jpeg',
    alt: 'Save Water competition artwork collage with certificate and mug prize',
  },
  {
    id: 'creative-global-art',
    title: 'Global Art Contest — Creative Contribution',
    medium: 'Fine Arts Entry',
    recognition: 'Certificate of Appreciation · ID GLOBALTIAFO391 (01/03/2026)',
    description:
      'Awarded Certificate of Appreciation by The Indian Art Fest jury in recognition of creative contribution to the Global Art Contest.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.04_PM__1__560a81fe.jpeg',
    alt: 'Global Art Contest Certificate of Appreciation by The Indian Art Fest awarded to Dikshitha Naik',
  },
  {
    id: 'creative-rangoli',
    title: 'Portrait Rangoli Artwork',
    medium: 'Color Powder Portrait Rangoli',
    recognition: 'Campus Cultural & Creative Activity',
    description:
      'Hand-crafted realistic portrait rangoli crafted directly from reference photography using layered color pigments.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.07_PM__1__e6219a4c.jpeg',
    alt: 'Dikshitha creating a vibrant portrait rangoli from a reference photograph',
  },
  {
    id: 'creative-greenhouse',
    title: 'Greenhouse Effect — Visual Science Poster',
    medium: 'Illustrated Educational Poster',
    recognition: 'Environmental Awareness Artwork',
    description:
      'Split-world infographic poster contrasting emissions and climate impact with renewable energy solutions and tree conservation.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.03_PM_2c93693a.jpeg',
    alt: 'Hand-drawn Greenhouse Effect awareness poster showing causes and sustainable solutions',
  },
  {
    id: 'creative-shadowtrack',
    title: 'ShadowTrack — Stealthy Anti-Theft Concept Poster',
    medium: 'Technical Concept Poster',
    recognition: 'Project Concept Presentation',
    description:
      'Hand-designed technical flow poster outlining mobile theft problem statistics, offline tracking, SIM change detection, remote control, and evidence alerts.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.06_PM__1__fd57f9b2.jpeg',
    alt: 'ShadowTrack mobile anti-theft technical project poster showing problem analysis and system features',
  },
];

export const SPORTS_CATEGORIES: SportCategory[] = [
  {
    id: 'box-cricket',
    name: 'Box Cricket',
    summary:
      'Competed across college box cricket tournaments, contributing to team coordination and winning performances.',
    traits: 'Teamwork · Quick Decision-Making · Composure',
    photos: [
      {
        id: 'cricket-bat',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.44.06_PM__1__652e326a.jpeg',
        caption: 'Dikshitha Naik with cricket bat at college tournament grounds',
        alt: 'Dikshitha Naik standing outdoors holding a wooden cricket bat',
      },
      {
        id: 'cricket-group',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.44.05_PM__2__4c508b67.jpeg',
        caption: 'Box Cricket team receiving winner recognition on the VIVA campus stage',
        alt: 'Group of college female athletes receiving a sports award certificate on stage',
      },
    ],
  },
  {
    id: 'chess',
    name: 'Chess',
    summary:
      'Represented in collegiate chess competitions, achieving winning positions through strategic planning and focused board discipline.',
    traits: 'Strategic Thinking · Concentration · Foresight',
    photos: [
      {
        id: 'chess-handshake',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.44.06_PM_5e2fc813.jpeg',
        caption: 'Sportsmanship handshake across the chessboard during tournament play',
        alt: 'Dikshitha Naik shaking hands with her opponent across a chessboard',
      },
      {
        id: 'chess-certificate',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.44.04_PM_51c5318d.jpeg',
        caption: 'Receiving Chess competition winner certificate on stage',
        alt: 'Dikshitha Naik standing on stage receiving her chess achievement certificate from faculty',
      },
    ],
  },
  {
    id: 'carrom',
    name: 'Carrom',
    summary:
      'Achieved winner recognition in college Carrom competitions, demonstrating precision control and steady partnership play.',
    traits: 'Precision · Focus · Consistency',
    photos: [
      {
        id: 'carrom-duo',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.44.05_PM_b1803d39.jpeg',
        caption: 'Two-player Carrom partners receiving achievement certificates on stage',
        alt: 'Two female students receiving Carrom competition certificates together on stage',
      },
    ],
  },
  {
    id: 'throwball',
    name: 'Throwball',
    summary:
      'Active squad member in inter-departmental and college Throwball tournaments, earning team honors across competition years.',
    traits: 'Collaboration · Agility · Sportsmanship',
    photos: [
      {
        id: 'throwball-field',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.44.05_PM__1__0ed73ee9.jpeg',
        caption: 'Throwball squad on the tournament ground with match ball',
        alt: 'Throwball women team smiling outdoors on the sports field holding the match ball',
      },
      {
        id: 'throwball-stage',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_7.44.06_PM__2__3a2b498a.jpeg',
        caption: 'Throwball team receiving certificate recognition on the VIVA festival stage',
        alt: 'Throwball team standing on stage receiving an award certificate from faculty',
      },
    ],
  },
];

export const VOLUNTEERING: VolunteeringItem[] = [
  {
    id: 'vol-nss-viva',
    organization: 'National Service Scheme (NSS) — VIVA Institute of Technology',
    role: 'Active NSS Student Member',
    duration: 'Diploma Years (2023 — 2026)',
    responsibilities: [
      'Visited a Vruddhashram (Old Age Home) as part of NSS outreach to spend supportive time with senior residents.',
      'Visited and interacted warmly with children at a special-needs school during community service drives.',
      'Volunteered in organizing and supporting campus social awareness initiatives and technical fest activities.',
    ],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_8.38.08_PM_b44dc46a.jpeg',
    imageCaption: 'NSS outreach visit interacting with children at a special-needs school',
    imageAlt: 'Dikshitha Naik smiling with children during an NSS special-needs school outreach visit',
  },
  {
    id: 'vol-techfest',
    organization: 'VIVA Institute of Technology',
    role: 'Technical Fest Volunteer & Seminar Participant',
    duration: '2023 — 2026',
    responsibilities: [
      'Supported coordination and student participation during the college technical festival.',
      'Actively participated in department technical workshops, seminars, and peer learning sessions.',
    ],
  },
  {
    id: 'vol-nayepankh',
    organization: 'NayePankh Foundation (Editable Volunteering Slot)',
    role: 'Community & Student Volunteer',
    duration: 'Dates editable upon certificate confirmation',
    responsibilities: [
      'Dedicated record slot for additional volunteering certificates, community outreach initiatives, and verified organizational roles.',
    ],
    note: 'Additional volunteering certificates and dates can be attached here.',
  },
];
