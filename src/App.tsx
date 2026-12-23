import { ContactFooter } from './components/ContactFooter'
import { ExperienceSection } from './components/ExperienceSection'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { PillarsAndSkills } from './components/PillarsAndSkills'
import { ProjectsSection } from './components/ProjectsSection'

export function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <PillarsAndSkills />
        <ProjectsSection />
        <ExperienceSection />
      </main>
      <ContactFooter />
    </div>
  )
}

export default App
