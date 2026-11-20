import { ArrowRight, Download, Mail } from 'lucide-react'
import { Github, Linkedin } from './Icons'
import { profil } from '../data'

function Hero() {
  return (
    <section className="hero" id="accueil">
      <div className="container hero-content">
        <div className="hero-text">
          {profil.disponibilite && (
            <p className="badge-dispo">
              <span className="dot" aria-hidden="true" />
              {profil.disponibilite}
            </p>
          )}
          <p className="hero-intro">Bonjour, je suis</p>
          <h1>{profil.nom}</h1>
          <h2>Développeur Web &amp; Data Engineer en formation</h2>
          <div className="hero-tags"><span>Data Engineering</span><span>Python & SQL</span><span>Développement web</span></div>
          <p className="hero-description">Je conçois des applications web utiles, claires et accessibles, et je suis actuellement en formation en Data Engineering pour concevoir des pipelines de données fiables et des solutions concrètes.</p>

          <div className="hero-buttons">
            <a href="#projets" className="btn btn-primary">
              Voir mes projets <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              <Mail size={18} /> Me contacter
            </a>
            {profil.cv && (
              <a href={profil.cv} className="btn btn-ghost" download>
                <Download size={18} /> Mon CV
              </a>
            )}
          </div>

          <div className="hero-socials">
            {profil.github && (
              <a href={profil.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={22} />
              </a>
            )}
            {profil.linkedin && (
              <a href={profil.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={22} />
              </a>
            )}
          </div>
        </div>

        <div className="hero-image">
          <img src="/ma-photo-professionnelle.jpg" alt={`Portrait professionnel de ${profil.nom}`} width="900" height="1200" />
          <div className="photo-caption"><span className="photo-caption-dot" /> Basé au Bénin · Disponible à distance</div>
        </div>
      </div>
    </section>
  )
}

export default Hero
