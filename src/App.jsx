import NavBar from './composant/NavBar'
import Hero from './composant/Hero'
import About from './composant/About'
import Skills from './composant/Skills'
import Projets from './composant/Projets'
import Roadmap from './composant/Roadmap'
import Contact from './composant/Contact'
import Footer from './composant/Footer'
import { useReveal } from './hooks'

function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <NavBar />
      <main id="contenu">
        <Hero />
        <About />
        <Skills />
        <Projets />
        <Roadmap />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
