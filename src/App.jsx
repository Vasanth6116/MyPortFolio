import ParticleBackground from './components/layout/ParticleBackground'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import TechStack from './components/sections/TechStack'
import Projects from './components/sections/Projects'
import AiEngineering from './components/sections/AiEngineering'
import Journey from './components/sections/Journey'
import Leadership from './components/sections/Leadership'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#060916] text-slate-100">
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <AiEngineering />
        <Journey />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
