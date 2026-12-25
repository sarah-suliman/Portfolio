
import About from "./components/About"
import AIHelper from "./components/AIHelper"
import Contact from "./components/Contact"
import Education from "./components/Education"
import EngineeringWorkflow from "./components/EngineeringWorkflow"
import Experience from "./components/Experience"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import InteractiveCircuitBackground from "./components/InteractiveCircuitBackground"
import Navbar from "./components/Navbar"
import Projects from "./components/Projects"
import Resume from "./components/Resume"
import Skills from "./components/Skills"
import useTheme from "./hooks/useTheme"

function App() {
  const { theme, setTheme, resolvedTheme } = useTheme()

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--background-color)] text-[var(--text-primary)]">
      <InteractiveCircuitBackground />

      <div className="relative z-10">
        <Navbar theme={theme} setTheme={setTheme} />

        <main>
          <Hero />
          <About />
          <Education />
          <EngineeringWorkflow />
          <Projects />
          <Experience />
          <Skills />
          <Resume />
          <Contact />
        </main>

        <Footer />
      </div>

      <AIHelper theme={resolvedTheme} />
    </div>
  )
}

export default App
