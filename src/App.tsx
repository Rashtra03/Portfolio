import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/sections/HeroSection'
import { MarqueeSection } from '@/components/sections/MarqueeSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { EducationSection } from '@/components/sections/EducationSection'
import { CertificationsSection } from '@/components/sections/CertificationsSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { FluidCursor } from '@/components/ui/FluidCursor'
import { NoiseOverlay } from '@/components/ui/NoiseOverlay'
import { ScrollProgress } from '@/components/ui/ScrollProgress'

export default function App() {
  return (
    <div className="min-h-screen bg-off-white text-charcoal relative selection:bg-charcoal selection:text-off-white">
      <CustomCursor />
      <FluidCursor />
      <NoiseOverlay />
      <ScrollProgress />
      <Navigation />
      <main>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
