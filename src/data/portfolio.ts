import { Project, Experience, Education, Certification, SkillCategory, NavItem, SocialLink } from '@/types'
import { assetUrl } from '@/lib/utils'

export const navItems: NavItem[] = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#skills' },
  { label: 'Journey', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks: SocialLink[] = [
  { name: 'Portfolio', url: 'https://rashtrab.vercel.app' },
  { name: 'GitHub', url: 'https://github.com/Rashtra03' },
  { name: 'GSSoC 2026', url: 'https://gssoc.girlscript.tech/' },
  { name: 'Email', url: 'mailto:krashtrabhushan@gmail.com' },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Python', 'TypeScript', 'JavaScript (ES6+)', 'C/C++'],
    icon: 'Code2',
  },
  {
    title: 'Web & APIs',
    skills: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'Node.js', 'Express', 'REST APIs', 'MongoDB'],
    icon: 'Layout',
  },
  {
    title: 'Tools & Cloud',
    skills: ['Git', 'GitHub', 'Vercel', 'Render', 'GitHub Pages', 'Razorpay API', 'Gemini API'],
    icon: 'Wrench',
  },
  {
    title: 'ML / Data',
    skills: ['TensorFlow', 'Keras', 'Streamlit', 'MobileNetV2', 'OpenCV'],
    icon: 'Server',
  },
  {
    title: 'Core CS & ECE',
    skills: ['Data Structures & Algorithms', 'Computer Networks', 'Embedded Systems', 'Microprocessors (8085/8086/8051)', 'Testing & Debugging'],
    icon: 'Cpu',
  },
]

export const projects: Project[] = [
  {
    id: 1,
    slug: 'reposcope',
    title: 'RepoScope',
    subtitle: 'Code Quality Evaluation Agent',
    category: 'AI / Agents',
    role: 'Creator · micro1 Hackathon',
    year: '2026',
    tech: ['Python', 'Gemini API', 'Agentic Workflows', 'Render'],
    description:
      'Built for the micro1 Agentic Workflows Hackathon to judge code quality from evidence. Runs real build, test, and lint checks, then uses a second model pass to verify the verdict.',
    highlights: ['micro1 Hackathon', 'Real Build & Lint Checks', 'Dual-Pass Verification', 'Live Deployed'],
    color: 'bg-charcoal',
    image: assetUrl('projects/reposcope.jpg'),
    aspectRatio: 1.62,
    accentHex: '#A3A3A3',
    link: 'https://reposcope-ai.onrender.com/',
    repoUrl: 'https://github.com/Rashtra03/RepoScope',
  },
  {
    id: 2,
    slug: 'campus-bites',
    title: 'Campus Bites',
    subtitle: 'Food Ordering App (Client Project)',
    category: 'Full-Stack Web',
    role: 'Full-Stack Developer',
    year: '2025',
    tech: ['React', 'Vite', 'FastAPI', 'Razorpay', 'Render'],
    description:
      'Built a FastAPI REST backend and modular React frontend with Razorpay online payments, deployed live on Vercel/GitHub Pages and Render.',
    highlights: ['Client Project', 'FastAPI Backend', 'Razorpay Payments', 'Live Deployed'],
    color: 'bg-muted-gray',
    image: assetUrl('projects/campus-bites.jpg'),
    aspectRatio: 1.54,
    accentHex: '#9C715B',
    link: 'https://campus-bites-smoky.vercel.app/',
    repoUrl: 'https://github.com/Rashtra03',
  },
  {
    id: 3,
    slug: 'sagar-csc-digital-seva',
    title: 'Sagar CSC Digital Seva',
    subtitle: 'Citizen Services Portal (Client Project)',
    category: 'Full-Stack Web',
    role: 'Lead Full-Stack Developer',
    year: '2025',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    description:
      'Delivered a live trilingual (English, Hindi, Hinglish) site for a Common Service Centre in Bihar. Handled requirements, full-stack development, and Vercel deployment.',
    highlights: ['Trilingual UI', 'Client Project', 'Vercel Deployed', 'Accessibility First'],
    color: 'bg-charcoal',
    image: assetUrl('projects/shiv-csc.jpg'),
    aspectRatio: 1.62,
    accentHex: '#C99A6B',
    link: 'https://sagar-csc.vercel.app/',
    repoUrl: 'https://github.com/Rashtra03',
  },
  {
    id: 4,
    slug: 'ecommerce-platform',
    title: 'E-Commerce Store',
    subtitle: 'Modern Online Store Interface',
    category: 'Frontend / UI',
    role: 'Frontend Engineer',
    year: '2024',
    tech: ['React', 'TypeScript', 'Redux', 'Tailwind CSS'],
    description:
      'Responsive web storefront with shopping cart operations, category filtering, search, dynamic product modal overlays, and simulated checkout pipeline.',
    highlights: ['Shopping Cart', 'Product Filtering', 'State Persistence', 'TypeScript'],
    color: 'bg-muted-gray',
    image: assetUrl('projects/ecommerce.jpg'),
    aspectRatio: 1.48,
    accentHex: '#B8A89A',
    link: 'https://rashtra03.github.io/E-Commerce-Store/',
    repoUrl: 'https://github.com/Rashtra03/E-Commerce-Store',
  },
  {
    id: 5,
    slug: 'refokus-clone',
    title: 'Refokus Clone',
    subtitle: 'High-End Interactive Web UI',
    category: 'Creative Dev',
    role: 'Interactive Developer',
    year: '2025',
    tech: ['React', 'Vite', 'Framer Motion', 'GSAP', 'Tailwind CSS'],
    description:
      'Smooth, agency-grade interactive web experience featuring custom mouse hover interactions, dynamic video player popups, marquee ticker animations, and scroll scrub visual effects.',
    highlights: ['GSAP Smooth Scroll', 'Mouse Tracking', 'Agency Aesthetic', 'Fluid Motion'],
    color: 'bg-charcoal',
    image: assetUrl('projects/refokus-clone.jpg'),
    aspectRatio: 1.68,
    accentHex: '#6E74D8',
    link: 'https://rashtra03.github.io/refokus_clone/',
    repoUrl: 'https://github.com/Rashtra03/refokus_clone',
  },
  {
    id: 6,
    slug: 'library-management-system',
    title: 'Library Management System',
    subtitle: 'Book Distribution & Inventory Tracker',
    category: 'Full-Stack Web',
    role: 'Full-Stack Developer',
    year: '2024',
    tech: ['Node.js', 'Express', 'MongoDB', 'React'],
    description:
      'Full-stack management system allowing administrators to issue, return, track, and manage library inventory seamlessly with real-time database queries.',
    highlights: ['Inventory Management', 'REST API', 'Database Indexing', 'Role Permissions'],
    color: 'bg-charcoal',
    image: assetUrl('projects/library-system.jpg'),
    aspectRatio: 1.6,
    accentHex: '#8E735B',
    link: 'https://github.com/Rashtra03',
  },
  {
    id: 7,
    slug: 'face-mask-detection-ml',
    title: 'Face-Mask Detection System',
    subtitle: 'Computer Vision & Deep Learning',
    category: 'ML / Vision',
    role: 'ML Engineer',
    year: '2025',
    tech: ['Python', 'TensorFlow', 'MobileNetV2', 'Streamlit', 'OpenCV'],
    description:
      'Trained a MobileNetV2 image classifier with TensorFlow/Keras and built an interactive Streamlit interface for real-time face-mask detection alongside MNIST classification experiments.',
    highlights: ['MobileNetV2 Model', 'Streamlit App', 'TensorFlow/Keras', 'Real-Time Detection'],
    color: 'bg-muted-gray',
    image: assetUrl('projects/ml-vision.jpg'),
    aspectRatio: 1.56,
    accentHex: '#4FA8A0',
    link: 'https://github.com/Rashtra03',
  },
]

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Intern',
    company: 'SBPDCL, ESD Patna City',
    period: '26 Oct 2026 – 20 Nov 2026',
    description:
      'Completed industrial internship through the Government of Bihar DSTTE internship portal.',
    type: 'internship',
  },
  {
    id: 2,
    role: 'Embedded Systems Intern',
    company: 'InternBee Trainings (AICTE approved)',
    period: 'Apr 2026 – May 2026',
    description:
      'Hands-on embedded programming and hardware interfacing. Scored 98% on the final assessment.',
    type: 'internship',
  },
  {
    id: 3,
    role: 'Software Programming Intern',
    company: 'ISA Summer School',
    period: 'Sep 2025 – Oct 2025',
    description:
      'Completed a software track covering core programming practice, analytical workflows, and problem solving.',
    type: 'internship',
  },
  {
    id: 4,
    role: 'Web / Software Development Intern',
    company: 'Invigo Infotech',
    period: '2025',
    description:
      'Implemented web application features in JavaScript and React in a software team. Collaborated with Git and GitHub; tested and debugged features before release.',
    type: 'internship',
  },
  {
    id: 5,
    role: 'Open Source Contributor',
    company: 'GSSoC 2026 & WoCS 2026',
    period: '2026',
    description:
      'Contributor in GirlScript Summer of Code 2026 and Winter of Code Social 2026. Working on assigned issues: JSON export (TrustLayer-AI), Windows audio capture (Murmury), and dark/light mode (AI-Resume-Analyzer).',
    type: 'opensource',
  },
]

export const educationList: Education[] = [
  {
    id: 1,
    degree: 'B.Tech, Electronics and Communication Engineering',
    institution: 'Shri Phanishwar Nath Renu Engineering College, Araria, Bihar',
    period: 'Expected 2027',
    score: 'CGPA: 7.18',
    description:
      'Coursework: Computer Networking, Computer Organization and Architecture, Microprocessors and Microcontrollers, Digital Signal Processing.',
  },
  {
    id: 2,
    degree: 'Senior Secondary (Class XII — Science)',
    institution: 'Kendriya Vidyalaya Katihar',
    period: '2021 – 2022',
    score: 'Passed with Distinction',
    description:
      'Focused on Physics, Chemistry, Mathematics, and Computer Science fundamentals.',
  },
  {
    id: 3,
    degree: 'Secondary School (Class X)',
    institution: 'Kendriya Vidyalaya Katihar',
    period: '2019 – 2020',
    score: 'Passed with High Honors',
    description:
      'Core foundation in mathematics, science, and computer literacy.',
  },
]

export const certificationsList: Certification[] = [
  {
    id: 1,
    title: 'Google Workspace Certified',
    issuer: 'Google',
    date: 'Certified',
    credentialUrl: 'https://cloud.google.com/',
  },
  {
    id: 2,
    title: 'Software Engineer Intern Certification',
    issuer: 'HackerRank',
    date: 'Verified Skills',
    credentialUrl: 'https://www.hackerrank.com/',
  },
  {
    id: 3,
    title: 'Embedded Systems (AICTE Approved — 98%)',
    issuer: 'InternBee Trainings',
    date: 'May 2026',
    credentialUrl: '#',
  },
  {
    id: 4,
    title: 'Software Programming Track',
    issuer: 'ISA Summer School',
    date: 'Oct 2025',
    credentialUrl: '#',
  },
  {
    id: 5,
    title: 'Python Programming Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'Certified',
    credentialUrl: 'https://netacad.com',
  },
  {
    id: 6,
    title: 'Responsive Web Design Certification',
    issuer: 'freeCodeCamp',
    date: 'Certified',
    credentialUrl: 'https://freecodecamp.org',
  },
]

export const marqueeSkills = [
  'React', 'TypeScript', 'FastAPI', 'Node.js', 'MongoDB', 'Python',
  'Gemini API', 'Razorpay API', 'TensorFlow', 'MobileNetV2', 'Streamlit',
  'GSAP', 'Tailwind CSS', 'Three.js', 'Vite', 'Git & GitHub',
]

export const coursework = [
  'Computer Networking',
  'Computer Organization & Architecture',
  'Microprocessors & Microcontrollers',
  'Digital Signal Processing',
  'Data Structures & Algorithms',
]

export const stats = [
  { value: 3, suffix: '+', label: 'Years Coding' },
  { value: 7, suffix: '+', label: 'Featured Builds' },
  { value: 6, suffix: '+', label: 'Certifications' },
  { value: 98, suffix: '%', label: 'InternBee Score' },
]

export const stackProficiency = [
  {
    name: 'React & Vite',
    category: 'Frontend Architecture',
    level: 92,
    description:
      'Modular component systems, custom hooks, state management, and fast Vite tooling for production-grade web applications.',
  },
  {
    name: 'FastAPI & Node.js',
    category: 'Backend & REST APIs',
    level: 86,
    description:
      'RESTful API backends with FastAPI, Express, MongoDB persistence, and Razorpay payment integration.',
  },
  {
    name: 'TypeScript & JS',
    category: 'Type-Safe Engineering',
    level: 88,
    description:
      'Strict contracts across UI layers, API payloads, and complex animation pipelines for maintainable codebases.',
  },
  {
    name: 'Python & Gemini API',
    category: 'AI Agents & ML',
    level: 82,
    description:
      'Agentic code evaluation workflows (RepoScope), TensorFlow/Keras classifiers, MobileNetV2, and Streamlit apps.',
  },
  {
    name: 'Tailwind & Motion',
    category: 'UI Systems & Animation',
    level: 91,
    description:
      'High-craft monochrome design systems, Framer Motion choreography, GSAP timelines, and WebGL shaders.',
  },
  {
    name: 'Embedded C & 8051',
    category: 'Hardware & ECE',
    level: 84,
    description:
      'Low-level hardware interfacing across 8051 microcontrollers and 8085/8086 microprocessors (98% assessment score).',
  },
]
