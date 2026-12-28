import { Project, Experience, Education, Certification, SkillCategory, NavItem, SocialLink } from '@/types'

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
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
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C/C++', 'HTML5/CSS3'],
    icon: 'Code2',
  },
  {
    title: 'Frontend Frameworks',
    skills: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Redux Toolkit'],
    icon: 'Layout',
  },
  {
    title: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'RESTful APIs', 'Mongoose'],
    icon: 'Server',
  },
  {
    title: 'Developer Tools',
    skills: ['Git/GitHub', 'Vercel', 'Postman', 'VS Code', 'Figma'],
    icon: 'Wrench',
  },
  {
    title: 'Embedded & ML',
    skills: ['Embedded C', '8051 Microcontroller', '8085/8086 Microprocessors', 'TensorFlow/Keras', 'OpenCV'],
    icon: 'Cpu',
  },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'SHIV CSC Digital Seva',
    subtitle: 'Government Services Portal',
    tech: ['React (Vite)', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    description:
      'Full-stack trilingual (English, Hindi, Hinglish) portal for government-authorized Common Service Center operations, enabling digital access to citizen services with responsive accessibility.',
    highlights: ['Trilingual UI', 'Vercel Deployed', 'Full-Stack Architecture', 'Accessibility First'],
    color: 'bg-charcoal',
    link: 'https://rashtrab.vercel.app',
  },
  {
    id: 2,
    title: 'Campus Bites',
    subtitle: 'College Canteen Order Management',
    tech: ['React', 'Vite', 'Framer Motion', 'Tailwind CSS'],
    description:
      'Migrated legacy canteen order flow into a modular 12-component React + Vite platform with real-time state management and sleek mobile menu interface.',
    highlights: ['12 Component Design', 'State Management', 'Modular Codebase', 'Fast Order UI'],
    color: 'bg-muted-gray',
    link: 'https://github.com/Rashtra03',
  },
  {
    id: 3,
    title: 'Refokus Clone',
    subtitle: 'High-End Interactive Web UI',
    tech: ['React', 'Vite', 'Framer Motion', 'GSAP', 'Tailwind CSS'],
    description:
      'Smooth, agency-grade interactive web experience featuring custom mouse hover interactions, dynamic video player popups, marquee ticker animations, and scroll scrub visual effects.',
    highlights: ['GSAP Smooth Scroll', 'Mouse Tracking', 'Agency Aesthetic', 'Fluid Motion'],
    color: 'bg-charcoal',
    link: 'https://github.com/Rashtra03',
  },
  {
    id: 4,
    title: 'E-Commerce Platform',
    subtitle: 'Modern Online Store Interface',
    tech: ['React', 'TypeScript', 'Redux', 'Tailwind CSS'],
    description:
      'Responsive web storefront with shopping cart operations, category filtering, search, dynamic product modal overlays, and simulated checkout pipeline.',
    highlights: ['Shopping Cart', 'Product Filtering', 'State Persistence', 'TypeScript'],
    color: 'bg-muted-gray',
    link: 'https://github.com/Rashtra03',
  },
  {
    id: 5,
    title: 'Library Management System',
    subtitle: 'Book Distribution & Inventory Tracker',
    tech: ['Node.js', 'Express', 'MongoDB', 'React'],
    description:
      'Full-stack management system allowing administrators to issue, return, track, and manage library inventory seamlessly with real-time database queries.',
    highlights: ['Inventory Management', 'REST API', 'Database Indexing', 'Role Permissions'],
    color: 'bg-charcoal',
    link: 'https://github.com/Rashtra03',
  },
  {
    id: 6,
    title: 'ML Vision & Classification Suite',
    subtitle: 'Computer Vision & Deep Learning',
    tech: ['Python', 'TensorFlow/Keras', 'OpenCV', 'MobileNetV2'],
    description:
      'MNIST digit classification neural network model combined with real-time webcam face mask detection powered by MobileNetV2 architecture and OpenCV image processing.',
    highlights: ['MNIST Classifier', 'Face Mask Detector', 'MobileNetV2', 'OpenCV Stream'],
    color: 'bg-muted-gray',
    link: 'https://github.com/Rashtra03',
  },
]

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Embedded Systems Intern',
    company: 'InternBee Trainings',
    period: 'Recent',
    description:
      'Architected practical assembly/C implementations on 8051 microcontrollers and 8085/8086 microprocessors. Authored detailed technical internship report on hardware interfacing.',
    type: 'internship',
  },
  {
    id: 2,
    role: 'Web Development Intern',
    company: 'Invigo Infotech',
    period: '2025',
    description:
      'Collaborated on client-facing frontend web interfaces, optimizing rendering speeds, component modularity, and cross-browser responsiveness.',
    type: 'internship',
  },
  {
    id: 3,
    role: 'Astronomy & Astrophysics Research Intern',
    company: 'ISA Summer School',
    period: 'Summer 2025',
    description:
      'Participated in data analysis and observational astrophysics workflows, working with astronomical datasets and analytical computing tools.',
    type: 'internship',
  },
  {
    id: 4,
    role: 'Freelance UI/UX & Web Developer',
    company: 'Funngro Platform',
    period: 'Ongoing',
    description:
      'Designed and developed custom web interfaces for independent client requests, delivering end-to-end design assets, layout responsive code, and deployment setup.',
    type: 'freelance',
  },
  {
    id: 5,
    role: 'Open Source Contributor',
    company: 'GirlScript Summer of Code (GSSoC 2026)',
    period: '2026',
    description:
      'Actively contributing code, bug fixes, and feature enhancements to open-source software projects within the GSSoC developer community.',
    type: 'opensource',
  },
]

export const educationList: Education[] = [
  {
    id: 1,
    degree: 'Bachelor of Technology in Electronics & Communication Engineering',
    institution: 'Shershah Engineering College / SPNREC, Araria',
    period: '2023 - 2027',
    score: 'Final-Year Undergraduate',
    description:
      'Specializing in microprocessors, digital signal processing, integrated circuits, and embedded programming alongside modern software engineering practices.',
  },
  {
    id: 2,
    degree: 'Senior Secondary (Class XII - Science / ECE Foundation)',
    institution: 'Kendriya Vidyalaya Katihar',
    period: '2021 - 2022',
    score: 'Passed with Distinction',
    description:
      'Focused on Physics, Chemistry, Mathematics, and Computer Science fundamentals.',
  },
  {
    id: 3,
    degree: 'Secondary School (Class X)',
    institution: 'Kendriya Vidyalaya Katihar',
    period: '2019 - 2020',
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
    title: 'Astronomy & Astrophysics Summer Program',
    issuer: 'ISA Summer School',
    date: 'Summer 2025',
    credentialUrl: '#',
  },
  {
    id: 4,
    title: 'Google AI & Machine Learning Foundations',
    issuer: 'Coursera / Google',
    date: 'Completed',
    credentialUrl: 'https://coursera.org',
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
  'React.js', 'TypeScript', 'Node.js', 'MongoDB', 'Python', 'TensorFlow',
  'OpenCV', 'Embedded C', 'GSAP', 'Tailwind CSS', 'Express.js', 'Three.js',
  'Vite', 'Framer Motion', 'REST APIs', 'Git & GitHub',
]

export const coursework = [
  'Digital Signal Processing',
  'Linear Control Systems',
  'Linear Integrated Circuits',
  'Microprocessors (8085/8086/8051)',
  'Computer Networks & Protocols',
  'Data Structures & Algorithms',
]

export const stats = [
  { value: '3+', label: 'Years Coding & Learning' },
  { value: '10+', label: 'Projects Built' },
  { value: '5+', label: 'Certifications Earned' },
  { value: '100%', label: 'Dedication & Focus' },
]