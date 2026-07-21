import type { Project, SkillCategory, ExperienceItem, Achievement, LeadershipRole, Language, Service, FAQItem } from '../types/portfolio';

// Imported visual assets
import saathRentalImg from '../assets/images/saath-rental.png';
import mailSentryImg from '../assets/images/mailsentry.png';
import doeObfuscatorImg from '../assets/images/doe-obfuscator.png';
import cyberbullyingImg from '../assets/images/cyberbullying-ai.png';
import pragmaticImg from '../assets/images/pragmatic-behaviour-ai.png';
import hospitalImg from '../assets/images/hospital-management.png';

// Certificate assets
import certWhiteboxImg from '../assets/images/cert-whitebox.png';
import certPdgroupImg from '../assets/images/cert-pdgroup.png';

export const PERSONAL_INFO = {
  name: 'MOHAMMED MISHAL S',
  firstName: 'Mohammed Mishal',
  lastName: 'S',
  title: 'FULL STACK DEVELOPER | CYBER SECURITY ANALYST',
  roles: [
    'Full Stack Developer',
    'Cyber Security Analyst',
    'AI & Machine Learning Enthusiast',
    'Problem Solver',
    'Innovative Software Engineer'
  ],
  location: 'Doha, Qatar',
  visaStatus: 'Residence Visa',
  phone: '+974 74403661',
  email: 'mishalshafi07@gmail.com',
  github: 'https://github.com/mishalshafi07',
  linkedin: 'https://www.linkedin.com/in/mishal-shafi-513455393',
  aboutSummary: `Motivated and detail-oriented Full Stack Developer with strong expertise in building end-to-end web applications using modern frontend and backend technologies. Skilled in JavaScript, React, Node.js, Express, MongoDB, and MySQL, with hands-on experience developing responsive UIs, REST APIs, and scalable systems. Additionally equipped with basic cybersecurity knowledge, including secure coding practices and understanding common security threats to ensure safer application development. Actively seeking an opportunity to contribute to innovative and impactful projects in a dynamic development team.`,
  stats: {
    projectsCompleted: '8+',
    programmingLanguages: '6+',
    certifications: '5+',
    awardsShortlists: '3+',
    internshipMonths: '9 Mos'
  }
};

export const PROJECTS: Project[] = [
  {
    id: 'saath-rental',
    title: 'SAATH RENTAL',
    category: 'Full Stack',
    shortDescription: 'A luxury cultural dress rental platform featuring diverse collections of cultural attire and wedding dresses for special occasions.',
    fullDescription: 'SAATH RENTAL is an exclusive e-commerce dress rental platform designed for cultural celebrations and weddings. Allows users to browse diverse traditional collections, select sizes and rental durations, schedule fittings, and complete secure reservations online.',
    image: saathRentalImg,
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    features: [
      'Cultural & wedding dress collection catalog filtering',
      'Interactive booking calendar & sizing guide',
      'Secure payment reservation & rental duration manager',
      'Responsive glassmorphic customer portal'
    ],
    architectureDetails: 'React SPA frontend connected to an Express/MongoDB backend providing real-time inventory reservation controls.',
    githubUrl: 'https://github.com/mishalshafi07',
    liveUrl: 'https://github.com/mishalshafi07',
    featured: true
  },
  {
    id: 'mailsentry',
    title: 'MAILSENTRY',
    category: 'Cyber Security',
    shortDescription: 'An intelligent email security platform that fetches the 50 most recent emails, automatically categorizing them and auditing threat levels.',
    fullDescription: 'MAILSENTRY is a cybersecurity email management platform that syncs user inbox accounts to retrieve the 50 most recent emails. Uses NLP algorithms to automatically categorize messages into security alerts, financial invoices, spam, and personal communications while screening for phishing risks.',
    image: mailSentryImg,
    technologies: ['Python', 'Natural Language Processing (NLP)', 'React', 'Node.js', 'Threat Analysis', 'Email API'],
    features: [
      'Real-time ingestion & categorization of recent 50 emails',
      'Automated NLP threat classification & spam audit',
      'Categorized inbox tabs with risk severity scoring',
      'Phishing link & malware attachment threat warnings'
    ],
    architectureDetails: 'Python sentiment & threat parsing backend feeding REST API endpoints to a glassmorphic security dashboard.',
    githubUrl: 'https://github.com/mishalshafi07',
    liveUrl: 'https://github.com/mishalshafi07',
    featured: true
  },
  {
    id: 'doe-code-obfuscator',
    title: 'DOE (Dynamic Obfuscation Engine)',
    category: 'Cyber Security',
    shortDescription: 'A specialized code obfuscation platform that transforms source code into an encrypted unreadable model to prevent reverse engineering.',
    fullDescription: 'DOE is an advanced code transformation and security engine that processes source code and restructures AST syntax trees, renaming variables, encrypting strings, and altering control flow into an incomprehensible model to protect intellectual property from reverse engineering.',
    image: doeObfuscatorImg,
    technologies: ['Python', 'Java', 'AST Analysis', 'Cryptography', 'Secure Coding'],
    features: [
      'Abstract Syntax Tree (AST) control flow flattening',
      'String encryption & symbol renaming engine',
      'Multi-language code transformation (Python, Java, JS)',
      'Obfuscated security build artifact generator'
    ],
    architectureDetails: 'Compiler pipeline analyzing AST syntax trees and substituting instructions with encrypted dynamic proxies.',
    githubUrl: 'https://github.com/mishalshafi07',
    liveUrl: 'https://github.com/mishalshafi07',
    featured: true
  },
  {
    id: 'cyberbullying-detection-ai',
    title: 'AI-Driven Cyberbullying Detection Platform',
    category: 'AI & ML',
    shortDescription: 'Developed an intelligent system that detects cyberbullying and harmful online content using AI and NLP techniques.',
    fullDescription: 'Developed an intelligent system using Natural Language Processing (NLP) and Machine Learning to detect cyberbullying in real time while promoting mental health awareness and safer online communication.',
    image: cyberbullyingImg,
    technologies: ['Python', 'Natural Language Processing (NLP)', 'Machine Learning (ML)', 'AI', 'React', 'Node.js'],
    features: [
      'Real-time text toxicity scanning',
      'Context-aware sentiment analysis & slang detection',
      'Automated mental health intervention triggers'
    ],
    architectureDetails: 'Built using NLP pipelines and BERT/LSTM classification models.',
    githubUrl: 'https://github.com/mishalshafi07',
    liveUrl: 'https://github.com/mishalshafi07',
    featured: false
  },
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    category: 'Java Desktop',
    shortDescription: 'Created a desktop-based hospital record system using Java and MySQL for seamless patient data management.',
    fullDescription: 'Desktop application developed using Java and MySQL for efficient hospital record management, patient admissions, doctor scheduling, and medical billing.',
    image: hospitalImg,
    technologies: ['Java', 'MySQL', 'JDBC', 'NetBeans'],
    features: [
      'Patient admissions and OPD queue records',
      'Doctor schedules and department management'
    ],
    architectureDetails: 'Java Swing/JavaFX MVC architecture connected to normalized MySQL database tables.',
    githubUrl: 'https://github.com/mishalshafi07',
    liveUrl: 'https://github.com/mishalshafi07',
    featured: false
  },
  {
    id: 'pragmatic-behaviour-analysis',
    title: 'AI-Powered Pragmatic Behaviour Analysis in Children',
    category: 'AI & ML',
    shortDescription: 'Designed a system using CNN, LSTM, and LLM to analyze early pragmatic behavior in children via MCQ inputs and real-time video.',
    fullDescription: 'Developed an AI system using CNN, LSTM, and LLM models for analysing children\'s pragmatic behaviour using questionnaire responses and real-time video feeds.',
    image: pragmaticImg,
    technologies: ['CNN', 'LSTM', 'LLM', 'Python', 'Machine Learning'],
    features: [
      'Multi-modal computer vision & questionnaire evaluation',
      'Facial landmark and pose analysis with CNN'
    ],
    architectureDetails: 'Frame-by-frame computer vision feature extraction combined with sequence modeling.',
    githubUrl: 'https://github.com/mishalshafi07',
    liveUrl: 'https://github.com/mishalshafi07',
    featured: false
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    categoryName: 'Programming Languages',
    icon: 'Code',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'Java', level: 85 },
      { name: 'C', level: 80 },
      { name: 'HTML', level: 95 },
      { name: 'MySQL', level: 88 }
    ]
  },
  {
    categoryName: 'Tools & Platforms',
    icon: 'Wrench',
    skills: [
      { name: 'Visual Studio Code', level: 95 },
      { name: 'GitHub', level: 92 },
      { name: 'Jupyter Notebook', level: 90 },
      { name: 'Google Colab', level: 90 },
      { name: 'MongoDB', level: 82 },
      { name: 'PyCharm', level: 85 },
      { name: 'NetBeans', level: 80 }
    ]
  },
  {
    categoryName: 'Technologies (AI/ML)',
    icon: 'Cpu',
    skills: [
      { name: 'Machine Learning (ML)', level: 88 },
      { name: 'Deep Learning (DL)', level: 85 },
      { name: 'Natural Language Processing (NLP)', level: 86 },
      { name: 'Artificial Intelligence (AI)', level: 88 },
      { name: 'CNN', level: 84 },
      { name: 'LSTM', level: 82 },
      { name: 'LLM', level: 80 }
    ]
  },
  {
    categoryName: 'Cyber Security & Network',
    icon: 'Shield',
    skills: [
      { name: 'Firewalls Configuration', level: 84 },
      { name: 'IDS / IPS Systems', level: 82 },
      { name: 'VPN Configuration', level: 85 },
      { name: 'Cyber Threat Analysis', level: 86 },
      { name: 'Malware & Ransomware Defense', level: 84 },
      { name: 'Secure Coding Practices', level: 88 }
    ]
  },
  {
    categoryName: 'Soft Skills & Leadership',
    icon: 'Award',
    skills: [
      { name: 'Leadership', level: 92 },
      { name: 'Teamwork', level: 94 },
      { name: 'Adaptability', level: 95 },
      { name: 'Event Management', level: 90 },
      { name: 'Communication', level: 92 }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cybersecurity-fullstack-internship',
    role: 'Cyber Security Analyst | Full Stack Developer',
    company: 'White and Box Tech Products',
    duration: '6 Months (2026)',
    type: 'Internship',
    responsibilities: [
      'Performed vulnerability assessments on web applications and systems.',
      'Worked on projects focused on application development and technology solutions.',
      'Designed and implemented technology-based solutions following secure coding standards.'
    ],
    skillsUsed: ['Full Stack Development', 'Vulnerability Assessment', 'Application Development', 'Technology Solutions'],
    highlights: 'Engineered secure full-stack solutions and executed application vulnerability assessments.',
    certificateUrl: certWhiteboxImg
  },
  {
    id: 'computer-operator-internship',
    role: 'Completed Training as Computer Operator',
    company: 'PD Group',
    duration: '3 Months (2025)',
    type: 'Internship',
    responsibilities: [
      'Data Entry & Documentation.',
      'System Monitoring & Basic Troubleshooting.',
      'Email & Communication Handling.'
    ],
    skillsUsed: ['Data Entry', 'System Monitoring', 'Troubleshooting', 'Documentation', 'Email Handling'],
    highlights: 'Ensured 100% data integrity and computer hardware/software operational uptime.',
    certificateUrl: certPdgroupImg
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ibm-rdbms-certificate',
    title: 'International Business Machines (IBM) Certificate in RDBMS',
    organization: 'IBM',
    category: 'Certification',
    description: 'Certified expertise in Relational Database Management Systems, SQL queries, and database administration.',
    year: 'March 2024',
    badge: 'IBM Specialist'
  },
  {
    id: 'intercollege-it-fest',
    title: 'Intercollege IT Fest Manglore',
    organization: 'IT Consortium',
    category: 'Competition',
    description: 'Awardee and participant in intercollegiate coding, web development, and tech symposium events.',
    year: 'October 2024',
    badge: 'IT Champion'
  },
  {
    id: 'yip-6-shortlist',
    title: 'Shortlisted, YIP 6.0 – Early Crop Disease Detection',
    organization: 'Young Innovation Programme',
    category: 'Innovation',
    description: 'Shortlisted for AI early crop disease detection innovation at state level.',
    year: 'Sep 2024',
    badge: 'YIP Innovator'
  },
  {
    id: 'best-project-shortlisted',
    title: 'Shortlisted, Best Project in Department of ICIS',
    organization: 'Department of ICIS',
    category: 'Academic Award',
    description: 'Project selected as top entry in ICIS software project showcase.',
    year: 'April 2025',
    badge: 'Best Project'
  },
  {
    id: 'it-quiz-champion',
    title: 'Participated in IT Quiz Conducted by Ministry of Defence',
    organization: 'Ministry of Defence',
    category: 'National Quiz',
    description: 'Recognized for performance in national cybersecurity and IT technology quiz competition.',
    year: 'June 2025',
    badge: 'Defence IT Quizzer'
  }
];

export const LEADERSHIP: LeadershipRole[] = [
  {
    id: 'sports-captain',
    role: 'Sports Captain of BCA Department',
    organization: 'Srinivas College, Mangalore',
    period: 'Tenure Leader',
    highlights: [
      'Led BCA sports teams across athletic meets and inter-departmental tournaments.',
      'Organized sports strategies, team motivation, and event schedules.'
    ]
  },
  {
    id: 'organising-committee',
    role: 'Organizing Committee Member, IT Fest 2024',
    organization: 'Srinivas College, Mangalore',
    period: 'Event Management',
    highlights: [
      'Coordinated technical events, venue logistics, participant registration, and fest execution.'
    ]
  },
  {
    id: 'it-sports-team-member',
    role: 'Team Member, IT & Sports Department BCA',
    organization: 'Srinivas College, Mangalore',
    period: 'Active Contributor',
    highlights: [
      'Active participant and contributor to departmental IT symposiums and sports initiatives.'
    ]
  }
];

export const LANGUAGES: Language[] = [
  { name: 'ENGLISH', proficiency: 'FLUENT', percentage: 95 },
  { name: 'HINDI', proficiency: 'FLUENT', percentage: 90 },
  { name: 'ARABIC', proficiency: 'READ AND WRITE', percentage: 75 },
  { name: 'TAMIL', proficiency: 'FLUENT', percentage: 85 },
  { name: 'MALAYALAM', proficiency: 'FLUENT (NATIVE)', percentage: 100 }
];

export const SERVICES: Service[] = [];
export const FAQS: FAQItem[] = [];
