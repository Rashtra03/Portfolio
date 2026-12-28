export interface Project {
  id: number
  slug: string
  title: string
  subtitle: string
  category: string
  role: string
  year: string
  tech: string[]
  description: string
  highlights: string[]
  color: string
  image: string
  aspectRatio: number
  accentHex: string
  link?: string
  repoUrl?: string
}

export interface Experience {
  id: number
  role: string
  company: string
  period: string
  description: string
  type: 'internship' | 'freelance' | 'opensource'
}

export interface Education {
  id: number
  degree: string
  institution: string
  period: string
  score?: string
  description: string
}

export interface Certification {
  id: number
  title: string
  issuer: string
  date: string
  credentialUrl?: string
  badge?: string
}

export interface SkillCategory {
  title: string
  skills: string[]
  icon: string
}

export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  name: string
  url: string
}

export interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
}