export const TYPED_PHRASES = [
  'React Developer',
  'Spring Boot Engineer',
  'AI/ML Explorer',
  'Full Stack Builder',
  'Problem Solver',
  'Code Craftsman',
]

export const STATS = [
  { num: '8.2', label: 'CGPA · Anna University' },
  { num: '5+', label: 'Projects Built' },
  { num: '10+', label: 'Technologies Learned' },
  { num: '4mo', label: 'Full Stack Internship' },
]

export const SKILL_CATEGORIES = [
  {
    icon: '🎨',
    title: 'Frontend',
    delay: '0s',
    items: [
      { name: 'React.js', pct: 90 },
      { name: 'HTML / CSS', pct: 95 },
      { name: 'Tailwind CSS', pct: 85 },
      { name: 'JavaScript', pct: 88 },
    ],
  },
  {
    icon: '⚙️',
    title: 'Backend',
    delay: '0.1s',
    items: [
      { name: 'Spring Boot', pct: 80 },
      { name: 'Java', pct: 78 },
      { name: 'Python', pct: 75 },
      { name: 'REST APIs', pct: 85 },
    ],
  },
  {
    icon: '🗄️',
    title: 'Database',
    delay: '0.2s',
    items: [
      { name: 'MySQL', pct: 82 },
      { name: 'SQLite', pct: 75 },
      { name: 'MongoDB', pct: 78 },
      { name: 'PostgreSQL', pct: 76 },
    ],
  },
  {
    icon: '🤖',
    title: 'AI & Tools',
    delay: '0.3s',
    items: [
      { name: 'Git / GitHub', pct: 88 },
      { name: 'Machine Learning', pct: 65 },
      { name: 'Flask', pct: 70 },
      { name: 'Scikit-learn', pct: 60 },
    ],
  },
]

export const TIMELINE_ITEMS = [
  {
    dotClass: 'g',
    lineClass: 'g',
    period: 'Jan 2026 — May 2026 · Training',
    role: 'Java Full Stack Course',
    org: 'QSpiders',
    desc: 'Completed intensive Java Full Stack training covering Core Java, Spring Boot, SQL, and modern frontend development. Built a full-stack E-Commerce Platform featuring user ordering, cart management, authentication, and an admin dashboard.',
  },
  {
    dotClass: 'p',
    lineClass: 'p',
    period: '2026 · Upskilling',
    role: 'Full Stack Development using AI',
    org: 'National Skill Development Corporation (NSDC) · Online',
    desc: 'Completed an online course in Full Stack Development using AI while upskilling after college hours, applying AI-assisted workflows and modern web technologies to build a personal developer portfolio.',
  },
  {
    dotClass: 'p',
    lineClass: 'p',
    period: 'Jan 2025 — Apr 2025 · Internship',
    role: 'Full Stack Trainee',
    org: 'I5 Technologies · Chennai',
    desc: 'Developed a Hotel Management System using React and Spring Boot with 5+ core modules. Built and integrated 10+ RESTful APIs enabling smooth data flow. Managed 1000+ database records and improved application performance by 25–30% through optimization and testing.',
  },
  {
    dotClass: 'g',
    lineClass: 'g',
    period: '2022 — 2026 · Education',
    role: 'B.E. Computer Science & Engineering',
    org: 'P.B. College of Engineering, Chennai · Anna University',
    desc: 'Maintaining a CGPA of 8.2 while building real-world full stack projects. Focused on software engineering principles, data structures, algorithms, and modern web development technologies.',
  },
  {
    dotClass: 'a',
    lineClass: null,
    period: '2021 — 2022 · Education',
    role: 'Higher Secondary Certificate (HSC)',
    org: 'P.A.K. Palanisamy Higher Secondary School, Chennai',
    desc: 'Completed HSC with 75%, building a strong foundation in mathematics and science that ignited a passion for computing and software development.',
  },
]

export const PROJECTS = [
  {
    num: '01 / E-Commerce',
    emoji: '🛒',
    name: 'E-Commerce Platform',
    desc: 'Full-stack e-commerce application with user ordering system, cart management, authentication, and a complete admin dashboard with CRUD operations for users, products, and orders.',
    tags: [
      { label: 'React.js', color: 'n' },
      { label: 'Spring Boot', color: 'p' },
      { label: 'MySQL', color: 'n' },
      { label: 'REST API', color: 'g' },
      { label: 'Auth', color: 'p' },
    ],
    demoUrl: 'https://barveen-palace.vercel.app/',
    githubUrl: 'https://github.com/Taufeeq29/Barveen_palace/tree/master',
    delay: '0s',
  },
  {
    num: '02 / Hospitality',
    emoji: '🏨',
    name: 'Hotel Management System',
    desc: 'Comprehensive hotel platform with booking, room allocation, customer management, and billing. Built 10+ RESTful APIs handling 1000+ records with 25–30% performance improvement.',
    tags: [
      { label: 'React.js', color: 'n' },
      { label: 'Spring Boot', color: 'p' },
      { label: '10+ APIs', color: 'n' },
      { label: 'CRUD', color: 'g' },
    ],
    demoUrl: 'https://hotel-management-mu-ten.vercel.app/',
    githubUrl: 'https://github.com/Taufeeq29/Hotel_Management',
    delay: '0.12s',
  },
  {
    num: '03 / AI · ML',
    emoji: '🧠',
    name: 'Salary Prediction System',
    desc: 'ML-powered salary prediction engine with interactive dashboard. Uses Scikit-learn regression models served via Flask API with real-time predictions and data visualization.',
    tags: [
      { label: 'Python', color: 'n' },
      { label: 'Flask', color: 'g' },
      { label: 'Scikit-learn', color: 'p' },
      { label: 'ML', color: 'n' },
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/Taufeeq29',
    delay: '0.24s',
  },
]

export const ORBIT_TECHS = [
  { label: 'React', style: { top: '50%', left: 'calc(50% + 90px)' } },
  { label: 'Java', style: { top: 'calc(50% - 90px)', left: '50%' } },
  { label: 'Python', style: { top: '50%', left: 'calc(50% - 90px)' } },
  { label: 'MySQL', style: { top: 'calc(50% + 90px)', left: '50%' } },
  { label: 'Spring Boot', style: { top: 'calc(50% - 95px)', left: 'calc(50% + 95px)' } },
  { label: 'JavaScript', style: { top: 'calc(50% - 95px)', left: 'calc(50% - 115px)' } },
  { label: 'Tailwind', style: { top: 'calc(50% + 95px)', left: 'calc(50% + 95px)' } },
  { label: 'Flask', style: { top: 'calc(50% + 95px)', left: 'calc(50% - 95px)' } },
  { label: 'REST APIs', style: { top: 'calc(50% - 180px)', left: '50%' } },
  { label: 'Git', style: { top: '50%', left: 'calc(50% + 180px)' } },
  { label: 'Scikit-learn', style: { top: 'calc(50% + 180px)', left: '50%' } },
  { label: 'SQLite', style: { top: '50%', left: 'calc(50% - 185px)' } },
]

export const CONTACT_CARDS = [
  {
    icon: '📱',
    label: 'Phone',
    value: '+91 94999 25086',
    href: 'tel:+919499925086',
    external: false,
  },
  {
    icon: '✉️',
    label: 'Email',
    value: 'parveentaufeeq9@gmail.com',
    href: 'mailto:parveentaufeeq9@gmail.com',
    external: false,
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'taufeeq-rahman-n',
    href: 'https://www.linkedin.com/in/taufeeq-rahman-n-853a93263',
    external: true,
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/Taufeeq29',
    href: 'https://github.com/Taufeeq29',
    external: true,
  },
]
