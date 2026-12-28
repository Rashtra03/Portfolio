import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/sections/HeroSection'
import { MarqueeSection } from '@/components/sections/MarqueeSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { JourneySection } from '@/components/sections/JourneySection'
import { ResumeSection } from '@/components/sections/ResumeSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { NoiseOverlay } from '@/components/ui/NoiseOverlay'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { Preloader } from '@/components/ui/Preloader'

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#000000] relative">
      <Preloader />
      <CustomCursor />
      <NoiseOverlay />
      <ScrollProgress />
      <Navigation />
      <main>
        {/* 0. White Hero — Front-page-only FluidCursor + smooth per-letter wave hover */}
        <HeroSection />
        {/* 1. Black Slim Tech Ticker */}
        <MarqueeSection />
        {/* 2. White About Manifesto (features Rashtra's monochrome portrait) */}
        <AboutSection />
        {/* 3. Black 3D Wave Ribbon Projects (RepoScope + updated live links, scroll-driven, no arrows) */}
        <ProjectsSection />
        {/* 4. Soft Alabaster Interactive Stats */}
        <StatsSection />
        {/* 5. Black Stack & Vertical Dividers */}
        <SkillsSection />
        {/* 6. Soft Stone Tabbed Journey */}
        <JourneySection />
        {/* 7. White Interactive Resume Viewer & Download */}
        <ResumeSection />
        {/* 8. Black Quick Contact */}
        <ContactSection />
      </main>
      {/* 9. White Exact fineacts.co Footer — Slow gravity-physics RASHTRA wordmark */}
      <Footer />
    </div>
  )
}
