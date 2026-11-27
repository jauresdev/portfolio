import { Mail } from 'lucide-react'
import { Github, Linkedin } from './Icons'
import { profil } from '../data'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <a href="#accueil" className="logo">{profil.nom}<span>.</span></a>
        <p className="footer-tagline">{profil.titre}</p>

        <nav className="footer-links" aria-label="Pied de page">
          <a href="#apropos">À propos</a>
          <a href="#competences">Compétences</a>
          <a href="#projets">Projets</a>
          <a href="#a-venir">À venir</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-socials">
          {profil.github && <a href={profil.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>}
          {profil.linkedin && <a href={profil.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>}
          {profil.email && <a href={`mailto:${profil.email}`} aria-label="E-mail"><Mail size={20} /></a>}
        </div>

        <p className="footer-bottom">
          © {new Date().getFullYear()} {profil.nom}. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}

export default Footer
